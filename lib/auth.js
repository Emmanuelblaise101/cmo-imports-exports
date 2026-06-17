import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export function verifyAuth() {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get('cmo_admin_session')?.value;

  if (!sessionToken) {
    throw new Error('Authentication session token is missing.');
  }

  const jwtSecret = process.env.JWT_SECRET || 'super-secret-jwt-token-cmo-imports-2026';

  try {
    const decoded = jwt.verify(sessionToken, jwtSecret);
    return decoded;
  } catch (err) {
    throw new Error('Authentication session token is invalid or expired.');
  }
}
