import bcrypt from 'bcrypt';
import prisma from '../config/db';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';

const SALT_ROUNDS = 10;

export interface RegisterInput {
  name?: string;
  email: string;
  password: string;
}

export const registerUser = async (data: RegisterInput) => {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    throw new Error('An account with this email already exists');
  }

  const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: { name: data.name, email: data.email, password: hashedPassword },
  });

  return issueTokens(user.id, user.email);
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('Invalid email or password');

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error('Invalid email or password');

  return issueTokens(user.id, user.email);
};

const issueTokens = async (userId: string, email: string) => {
  const accessToken = signAccessToken({ id: userId, email });
  const refreshToken = signRefreshToken({ id: userId, email });

  // Hash the refresh token before storing — same principle as passwords,
  // so a leaked DB row can't be replayed as-is.
  const refreshTokenHash = await bcrypt.hash(refreshToken, SALT_ROUNDS);
  await prisma.user.update({ where: { id: userId }, data: { refreshTokenHash } });

  return { user: { id: userId, email }, accessToken, refreshToken };
};

export const refreshAccessToken = async (refreshToken: string) => {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new Error('Invalid or expired refresh token');
  }

  const user = await prisma.user.findUnique({ where: { id: payload.id } });
  if (!user || !user.refreshTokenHash) {
    throw new Error('Refresh token has been revoked');
  }

  const isValid = await bcrypt.compare(refreshToken, user.refreshTokenHash);
  if (!isValid) throw new Error('Refresh token has been revoked');

  // Rotate on every use — old refresh token becomes invalid immediately
  return issueTokens(user.id, user.email);
};

export const logoutUser = async (userId: string) => {
  await prisma.user.update({ where: { id: userId }, data: { refreshTokenHash: null } });
};