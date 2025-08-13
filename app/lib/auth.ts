import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { DatabaseService } from './database-service';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  static async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  static generateToken(user: AuthUser): string {
    return jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        name: user.name, 
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );
  }

  static verifyToken(token: string): AuthUser | null {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      return {
        id: decoded.id,
        email: decoded.email,
        name: decoded.name,
        role: decoded.role
      };
    } catch (error) {
      return null;
    }
  }

  static async login(email: string, password: string): Promise<{ user: AuthUser; token: string } | null> {
    try {
      const query = 'SELECT * FROM users WHERE email = $1 AND is_active = true';
      const result = await DatabaseService.query(query, [email]);
      
      if (result.rows.length === 0) {
        return null;
      }

      const user = result.rows[0];
      const isValidPassword = await this.verifyPassword(password, user.password_hash);
      
      if (!isValidPassword) {
        return null;
      }

      // Update last login
      await DatabaseService.query(
        'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
        [user.id]
      );

      const authUser: AuthUser = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      };

      const token = this.generateToken(authUser);

      return { user: authUser, token };
    } catch (error) {
      console.error('Login error:', error);
      return null;
    }
  }

  static async createUser(userData: {
    email: string;
    password: string;
    name: string;
    role?: string;
  }): Promise<AuthUser | null> {
    try {
      const hashedPassword = await this.hashPassword(userData.password);
      
      const query = `
        INSERT INTO users (email, password_hash, name, role)
        VALUES ($1, $2, $3, $4)
        RETURNING id, email, name, role
      `;
      
      const values = [
        userData.email,
        hashedPassword,
        userData.name,
        userData.role || 'admin'
      ];
      
      const result = await DatabaseService.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Create user error:', error);
      return null;
    }
  }

  static async getUserFromRequest(request: NextRequest): Promise<AuthUser | null> {
    try {
      const authHeader = request.headers.get('authorization');
      const cookieToken = request.cookies.get('auth-token')?.value;
      
      const token = authHeader?.replace('Bearer ', '') || cookieToken;
      
      if (!token) {
        return null;
      }

      return this.verifyToken(token);
    } catch (error) {
      return null;
    }
  }

  static requireAuth(handler: (request: NextRequest, user: AuthUser) => Promise<Response>) {
    return async (request: NextRequest) => {
      const user = await this.getUserFromRequest(request);
      
      if (!user) {
        return new Response(
          JSON.stringify({ error: 'Authentication required' }),
          { 
            status: 401,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }

      return handler(request, user);
    };
  }

  static requireRole(role: string, handler: (request: NextRequest, user: AuthUser) => Promise<Response>) {
    return async (request: NextRequest) => {
      const user = await this.getUserFromRequest(request);
      
      if (!user) {
        return new Response(
          JSON.stringify({ error: 'Authentication required' }),
          { 
            status: 401,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }

      if (user.role !== role && user.role !== 'admin') {
        return new Response(
          JSON.stringify({ error: 'Insufficient permissions' }),
          { 
            status: 403,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }

      return handler(request, user);
    };
  }
}

// Middleware helper for client-side auth
export function withAuth<T extends (...args: any[]) => any>(
  WrappedComponent: T
): T {
  const AuthenticatedComponent = (props: any) => {
    // This would be implemented on the client side
    // For now, we'll just return the component
    return WrappedComponent(props);
  };

  return AuthenticatedComponent as T;
}

// Session management
export class SessionService {
  static setAuthCookie(token: string): string {
    const maxAge = 7 * 24 * 60 * 60; // 7 days in seconds
    return `auth-token=${token}; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}; Path=/`;
  }

  static clearAuthCookie(): string {
    return 'auth-token=; HttpOnly; Secure; SameSite=Strict; Max-Age=0; Path=/';
  }

  static async validateSession(token: string): Promise<AuthUser | null> {
    return AuthService.verifyToken(token);
  }
}

// Rate limiting for auth endpoints
export class RateLimiter {
  private static attempts: Map<string, { count: number; resetTime: number }> = new Map();

  static isRateLimited(identifier: string, maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000): boolean {
    const now = Date.now();
    const record = this.attempts.get(identifier);

    if (!record || now > record.resetTime) {
      this.attempts.set(identifier, { count: 1, resetTime: now + windowMs });
      return false;
    }

    if (record.count >= maxAttempts) {
      return true;
    }

    record.count++;
    return false;
  }

  static clearAttempts(identifier: string): void {
    this.attempts.delete(identifier);
  }
}
