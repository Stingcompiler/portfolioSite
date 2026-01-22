from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError, InvalidToken
from django.contrib.auth import authenticate
from django.conf import settings


def get_tokens_for_user(user):
    """Generate JWT tokens for user."""
    refresh = RefreshToken.for_user(user)
    return {
        'access': str(refresh.access_token),
        'refresh': str(refresh),
    }


def set_auth_cookies(response, tokens):
    """Set JWT tokens in HttpOnly cookies."""
    response.set_cookie(
        key=settings.JWT_AUTH_COOKIE,
        value=tokens['access'],
        httponly=settings.JWT_AUTH_COOKIE_HTTP_ONLY,
        secure=settings.JWT_AUTH_COOKIE_SECURE,
        samesite=settings.JWT_AUTH_COOKIE_SAMESITE,
        max_age=settings.SIMPLE_JWT['ACCESS_TOKEN_LIFETIME'].total_seconds(),
        path='/'
    )
    response.set_cookie(
        key=settings.JWT_AUTH_REFRESH_COOKIE,
        value=tokens['refresh'],
        httponly=settings.JWT_AUTH_COOKIE_HTTP_ONLY,
        secure=settings.JWT_AUTH_COOKIE_SECURE,
        samesite=settings.JWT_AUTH_COOKIE_SAMESITE,
        max_age=settings.SIMPLE_JWT['REFRESH_TOKEN_LIFETIME'].total_seconds(),
        path='/'
    )
    return response


def clear_auth_cookies(response):
    """Clear JWT cookies."""
    response.set_cookie(
        key=settings.JWT_AUTH_COOKIE,
        value='',
        httponly=settings.JWT_AUTH_COOKIE_HTTP_ONLY,
        secure=settings.JWT_AUTH_COOKIE_SECURE,
        samesite=settings.JWT_AUTH_COOKIE_SAMESITE,
        max_age=0,
        expires='Thu, 01 Jan 1970 00:00:00 GMT',
        path='/'
    )
    response.set_cookie(
        key=settings.JWT_AUTH_REFRESH_COOKIE,
        value='',
        httponly=settings.JWT_AUTH_COOKIE_HTTP_ONLY,
        secure=settings.JWT_AUTH_COOKIE_SECURE,
        samesite=settings.JWT_AUTH_COOKIE_SAMESITE,
        max_age=0,
        expires='Thu, 01 Jan 1970 00:00:00 GMT',
        path='/'
    )
    return response


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """
    Login user and set JWT tokens in HttpOnly cookies.
    """
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response(
            {'error': 'Username and password are required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    user = authenticate(username=username, password=password)
    
    if user is None:
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    if not user.is_active:
        return Response(
            {'error': 'Account is disabled'},
            status=status.HTTP_403_FORBIDDEN
        )
    
    tokens = get_tokens_for_user(user)
    response = Response({
        'message': 'Login successful',
        'user': {
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_staff': user.is_staff,
        }
    })
    
    return set_auth_cookies(response, tokens)


@api_view(['POST'])
@permission_classes([AllowAny])
def logout_view(request):
    """
    Logout user by clearing JWT cookies and blacklisting refresh token.
    """
    response = Response({'message': 'Logout successful'})
    
    # Try to blacklist the refresh token
    refresh_token = request.COOKIES.get(settings.JWT_AUTH_REFRESH_COOKIE)
    if refresh_token:
        try:
            token = RefreshToken(refresh_token)
            token.blacklist()
        except (TokenError, InvalidToken):
            pass  # Token was invalid or already blacklisted
    
    return clear_auth_cookies(response)


@api_view(['POST'])
@permission_classes([AllowAny])
def refresh_view(request):
    """
    Refresh access token using refresh token from cookie.
    """
    refresh_token = request.COOKIES.get(settings.JWT_AUTH_REFRESH_COOKIE)
    
    if not refresh_token:
        return Response(
            {'error': 'No refresh token'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    try:
        refresh = RefreshToken(refresh_token)
        tokens = {
            'access': str(refresh.access_token),
            'refresh': str(refresh),
        }
        
        response = Response({'message': 'Token refreshed'})
        return set_auth_cookies(response, tokens)
        
    except (TokenError, InvalidToken) as e:
        response = Response(
            {'error': 'Invalid or expired refresh token'},
            status=status.HTTP_401_UNAUTHORIZED
        )
        return clear_auth_cookies(response)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me_view(request):
    """
    Get current user information.
    """
    user = request.user
    return Response({
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
        'is_staff': user.is_staff,
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def ratelimited_error(request, exception=None):
    """
    View for rate limit exceeded responses.
    """
    return Response(
        {'error': 'Rate limit exceeded. Please try again later.'},
        status=status.HTTP_429_TOO_MANY_REQUESTS
    )
