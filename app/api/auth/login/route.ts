import { NextRequest, NextResponse } from 'next/server';
import { AuthService, SessionService, RateLimiter } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Rate limiting
    const clientIP = request.headers.get('x-forwarded-for') || 'unknown';
    if (RateLimiter.isRateLimited(`login:${clientIP}`)) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please try again later.' },
        { status: 429 }
      );
    }

    // Attempt login
    const result = await AuthService.login(email, password);
    
    if (!result) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Clear rate limit on successful login
    RateLimiter.clearAttempts(`login:${clientIP}`);

    // Create response with auth cookie
    const response = NextResponse.json({
      success: true,
      user: result.user,
      token: result.token
    });

    // Set HTTP-only cookie
    response.headers.set('Set-Cookie', SessionService.setAuthCookie(result.token));

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check if user is already authenticated
    const user = await AuthService.getUserFromRequest(request);
    
    if (user) {
      return NextResponse.json({
        authenticated: true,
        user
      });
    }

    return NextResponse.json({
      authenticated: false
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
