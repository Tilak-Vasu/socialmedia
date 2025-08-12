from django.shortcuts import render, get_object_or_404

# Create your views here.
# api/views.py

from rest_framework import viewsets, generics, status
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly,AllowAny
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Profile, Post, Comment, Like
from .serializers import ProfileSerializer, PostSerializer, CommentSerializer, UserRegistrationSerializer, UserSearchSerializer
from .permissions import IsOwnerOrReadOnly
from django.contrib.auth import get_user_model
from allauth.socialaccount.providers.google.views import GoogleOAuth2Adapter
from allauth.socialaccount.providers.oauth2.client import OAuth2Client
from dj_rest_auth.registration.views import SocialLoginView
User = get_user_model()

class GoogleLogin(SocialLoginView):
    """
    Handles the logic for logging in or registering a user via Google.
    This view receives the access_token from the frontend.
    """
    adapter_class = GoogleOAuth2Adapter
    callback_url = "http://127.0.0.1:8000/accounts/google/login/callback/"
    client_class = OAuth2Client
    
class RegisterView(generics.CreateAPIView):
    """
    A view for creating (registering) new users.
    When a new user is created, a corresponding profile is also created.
    """
    queryset = User.objects.all()
    permission_classes = [AllowAny] # Anyone can hit this endpoint
    serializer_class = UserRegistrationSerializer

    def perform_create(self, serializer):
        """
        This method is called when a new user is being created.
        """
        # First, create the user by calling the serializer's save method.
        user = serializer.save()
        
        # --- THIS IS THE FIX ---
        # Now, create a Profile instance linked to the new user.
        Profile.objects.create(user=user)


# NEW: View for getting a user's profile by username
class UserProfileView(generics.RetrieveAPIView):
    """
    Get a user's public profile by username
    """
    serializer_class = UserSearchSerializer  # Or create a dedicated UserProfileSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'username'
    
    def get_object(self):
        username = self.kwargs['username']
        return get_object_or_404(User, username=username)


# ViewSet for Post provides list, create, retrieve, update, destroy actions.
class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        # Automatically set the author to the logged-in user when creating a new post.
        serializer.save(author=self.request.user)
    
    # Custom action at /api/posts/{id}/like/ to handle liking/unliking
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def like(self, request, pk=None):
        post = self.get_object()
        user = request.user
        try:
            # If the like exists, remove it (unlike)
            like = Like.objects.get(post=post, user=user)
            like.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except Like.DoesNotExist:
            # If the like does not exist, create it (like)
            Like.objects.create(post=post, user=user)
            return Response(status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def liked(self, request):
        """
        Returns all posts that have been liked by the currently authenticated user.
        """
        # Filter the Post model to find posts where the 'likes' relationship
        # contains the current user.
        liked_posts = Post.objects.filter(likes__user=request.user)
        
        # Paginate the results (good practice for long lists)
        page = self.paginate_queryset(liked_posts)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = self.get_serializer(liked_posts, many=True)
        return Response(serializer.data)
    
    # NEW: Custom action to get posts by a specific user
    @action(detail=False, methods=['get'], url_path='user/(?P<username>[^/.]+)', permission_classes=[IsAuthenticatedOrReadOnly])
    def by_user(self, request, username=None):
        """
        Get all posts by a specific user
        """
        user = get_object_or_404(User, username=username)
        posts = self.get_queryset().filter(author=user).order_by('-created_at')
        
        # Paginate the results
        page = self.paginate_queryset(posts)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
            
        serializer = self.get_serializer(posts, many=True)
        return Response(serializer.data)
    
    
# ViewSet for Comments, nested under a post.
class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticatedOrReadOnly] # Only owner can edit/delete, handled by serializer/view logic

    def get_queryset(self):
        # Filter comments to only those for the post specified in the URL.
        return self.queryset.filter(post_id=self.kwargs['post_pk'])

    def perform_create(self, serializer):
        # Automatically associate the comment with the correct post and author.
        post = Post.objects.get(pk=self.kwargs['post_pk'])
        serializer.save(author=self.request.user, post=post)

# View for retrieving and updating the logged-in user's profile.
class ProfileView(generics.RetrieveUpdateAPIView):
    """
    Handles retrieving and updating the profile for the
    currently authenticated user.
    """
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        """
        This method is overridden to safely fetch the profile
        that belongs to the currently logged-in user.
        """
        # This will now succeed because the profile is created at registration.
        # However, for resiliency, a get_or_create is even safer.
        profile, created = self.queryset.get_or_create(user=self.request.user)
        return profile
    
# View for searching users.
class UserSearchView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSearchSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Filter users based on the 'q' query parameter.
        username = self.request.query_params.get('q', None)
        if username is not None:
            return self.queryset.filter(username__icontains=username)
        return User.objects.none() # Return no users if no query