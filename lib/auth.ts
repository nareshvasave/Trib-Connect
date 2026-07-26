import { CURRENT_USER } from './mock-data';
import { User, Role } from './types';

export interface TokenPayload {
  userId: string;
  email: string;
  role: Role;
  username: string;
  exp: number;
}

export function generateJWT(user: Partial<User>): string {
  const payload: TokenPayload = {
    userId: user.id || 'usr_101',
    email: user.email || 'birsa@adivasiconnect.org',
    role: user.role || 'USER',
    username: user.username || 'birsa_munda',
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
}

export function verifyJWT(token: string): TokenPayload | null {
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
    if (decoded.exp && decoded.exp < Date.now()) {
      return null;
    }
    return decoded as TokenPayload;
  } catch (err) {
    return null;
  }
}

export function hasPermission(userRole: Role, requiredRole: Role): boolean {
  const hierarchy: Record<Role, number> = {
    USER: 1,
    CREATOR: 2,
    MODERATOR: 3,
    ADMIN: 4,
    SUPER_ADMIN: 5,
  };
  return hierarchy[userRole] >= hierarchy[requiredRole];
}
