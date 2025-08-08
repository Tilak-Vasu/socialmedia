# api/serializers.py

from dj_rest_auth.serializers import LoginSerializer as RestAuthLoginSerializer

from rest_framework import serializers
from .models import Profile, Post, Comment, Like
from django.contrib.auth import get_user_model
from django.contrib.auth import authenticate

User = get_user_model()

class CustomLoginSerializer(serializers.Serializer):
    """
    Handles login for users with either their email or username.
    """
    login = serializers.CharField(required=True)
    password = serializers.CharField(
        style={'input_type': 'password'},
        trim_whitespace=False,
        required=True,
    )

    def validate(self, attrs):
        login = attrs.get('login')
        password = attrs.get('password')

        if not login or not password:
            raise serializers.ValidationError('Must include "login" and "password".', code='authorization')

        # Use Django's built-in authentication system, which will automatically
        # try our custom EmailOrUsernameBackend.
        request = self.context.get('request')
        user = authenticate(request=request, username=login, password=password)

        if not user:
            # If authentication fails, raise a validation error.
            msg = 'Unable to log in with provided credentials.'
            raise serializers.ValidationError(msg, code='authorization')

        # If authentication succeeds, attach the user to the serializer's data.
        attrs['user'] = user
        return attrs



# Serializer to display basic user info, used for search results.
class UserSearchSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'profile'] # Assuming you have a related_name 'profile' on the Profile model

# Serializer for viewing and editing the logged-in user's profile.
class ProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    class Meta:
        model = Profile
        fields = ['username', 'bio', 'profile_picture']

# Serializer for comments, showing who commented.
class CommentSerializer(serializers.ModelSerializer):
    author_username = serializers.ReadOnlyField(source='author.username')
    class Meta:
        model = Comment
        fields = ['id', 'post', 'author_username', 'text', 'created_at']
        read_only_fields = ['post']

# The main serializer for Posts, which includes nested/calculated data.
class PostSerializer(serializers.ModelSerializer):
    author_username = serializers.ReadOnlyField(source='author.username')
    likes_count = serializers.SerializerMethodField()
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = Post
        fields = [
            'id',
            'author', # Keep for write operations
            'author_username', # Read-only for display
            'media_file',
            'description',
            'created_at',
            'likes_count',
            'comments',
        ]
        # The author is automatically set to the logged-in user in the view.
        read_only_fields = ['author']

    def validate(self, data):
        """
        Check that a post has either a media file or a description.
        """
        has_media = data.get('media_file')
        has_description = data.get('description')

        if not has_media and not has_description:
            raise serializers.ValidationError("A post must have either an image/video or a description.")
        
        return data

    def get_likes_count(self, obj):
        return obj.likes.count()
        