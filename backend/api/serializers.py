from django.contrib.auth import get_user_model
from django.utils.translation import gettext_lazy as _
from rest_framework import serializers
from rest_framework.validators import UniqueValidator
from dj_rest_auth.registration.serializers import RegisterSerializer as RestAuthRegisterSerializer
from dj_rest_auth.serializers import LoginSerializer, UserDetailsSerializer

from .models import Profile, Post, Comment

User = get_user_model()


# -----------------------
# LOGIN: username OR email
# -----------------------
class UsernameOrEmailLoginSerializer(LoginSerializer):
    identifier = serializers.CharField(required=True)
    password = serializers.CharField(style={'input_type': 'password'})

    def validate(self, attrs):
        identifier = attrs.get('identifier')
        password = attrs.get('password')

        if not identifier or not password:
            raise serializers.ValidationError(_("Must include 'identifier' and 'password'."))

        # Figure out if identifier is an email or username
        if '@' in identifier:
            try:
                user_obj = User.objects.get(email__iexact=identifier)
                username = user_obj.get_username()
            except User.DoesNotExist:
                raise serializers.ValidationError(_("Invalid email or password."))
        else:
            username = identifier

        attrs['username'] = username
        return super().validate(attrs)

class UserRegistrationSerializer(serializers.ModelSerializer):
    """
    Handles the creation of a new user and their associated profile.
    This serializer is used by our simple, custom RegisterView.
    """
    # We add password2 for confirmation on the frontend
    password2 = serializers.CharField(style={'input_type': 'password'}, write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password", "password2"]
        extra_kwargs = {
            'password': {'write_only': True} # Password should not be readable
        }

    def validate(self, attrs):
        """
        Ensure the two password fields match.
        """
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        
        # Check if email already exists
        if User.objects.filter(email=attrs['email']).exists():
            raise serializers.ValidationError({"email": "A user with that email already exists."})
            
        # Check if username already exists
        if User.objects.filter(username=attrs['username']).exists():
            raise serializers.ValidationError({"username": "A user with that username already exists."})

        return attrs

    def create(self, validated_data):
        """
        Creates the user and their profile.
        """
        # Remove password2 from the data before creating the user
        validated_data.pop('password2')
        
        # Use create_user to properly hash the password
        user = User.objects.create_user(**validated_data)
        
        # Create the user's profile automatically
        Profile.objects.create(user=user)
        
        return user


# -----------------------
# PROFILE (nested)
# -----------------------
class ProfileSerializerForUser(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ['bio', 'profile_picture']


class PostAuthorSerializer(serializers.ModelSerializer):
    profile = ProfileSerializerForUser(read_only=True)
    class Meta:
        model = User
        fields = ['id', 'username', 'profile']


# -----------------------
# COMMENTS
# -----------------------
class CommentSerializer(serializers.ModelSerializer):
    author = PostAuthorSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'author', 'text', 'created_at']
        read_only_fields = ['author']


# -----------------------
# POSTS
# -----------------------
class PostSerializer(serializers.ModelSerializer):
    author = PostAuthorSerializer(read_only=True)
    comments = CommentSerializer(many=True, read_only=True)
    likes_count = serializers.SerializerMethodField()
    is_liked_by_user = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            'id', 'author', 'media_file', 'description', 'created_at',
            'likes_count', 'is_liked_by_user', 'comments',
        ]

    def get_likes_count(self, obj):
        return obj.likes.count()

    def get_is_liked_by_user(self, obj):
        user = self.context['request'].user
        return user.is_authenticated and obj.likes.filter(user=user).exists()

    def validate(self, data):
        request = self.context.get('request')
        has_media = request.FILES.get('media_file') if request else None
        has_description = data.get('description')

        if not has_media and not has_description:
            raise serializers.ValidationError("A post must have either an image/video or a description.")
        
        return data


# -----------------------
# CURRENT USER
# -----------------------
class CurrentUserSerializer(UserDetailsSerializer):
    profile = ProfileSerializerForUser(read_only=True)

    class Meta(UserDetailsSerializer.Meta):
        model = User
        fields = ['id', 'username', 'email', 'profile']


# -----------------------
# PROFILE MAIN
# -----------------------
class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ['bio', 'profile_picture']


# -----------------------
# USER SEARCH
# -----------------------
class UserSearchSerializer(serializers.ModelSerializer):
    profile = ProfileSerializerForUser(read_only=True)
    class Meta:
        model = User
        fields = ['username', 'profile']


