from django.shortcuts import render

# Create your views here.
# api/views.py

from rest_framework import viewsets, generics, status
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Profile, Post, Comment, Like
from .serializers import ProfileSerializer, PostSerializer, CommentSerializer, UserSearchSerializer
from .permissions import IsOwnerOrReadOnly
from django.contrib.auth import get_user_model

User = get_user_model()

# ViewSet for Post provides list, create, retrieve, update, destroy actions.
class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]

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
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        # Return the profile of the currently authenticated user.
        return self.request.user.profile

# View for searching users.
class UserSearchView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSearchSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Filter users based on the 'username' query parameter.
        username = self.request.query_params.get('username', None)
        if username is not None:
            return self.queryset.filter(username__icontains=username)
        return User.objects.none() # Return no users if no query