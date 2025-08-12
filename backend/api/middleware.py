# api/middleware.py

class CrossOriginOpenerPolicyMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        # This header allows popups from other origins (like Google's)
        # to work correctly with your site.
        response['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
        return response