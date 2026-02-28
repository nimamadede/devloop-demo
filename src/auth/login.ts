import bcrypt from 'bcryptjs';
import { generateToken } from './jwt';

export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResult {
  success: boolean;
  token?: string;
  user?: { id: string; email: string };
  error?: string;
}

// 模拟用户数据库（实际项目应使用真实数据库）
const users: Map<string, User> = new Map();

export async function registerUser(
  email: string,
  password: string
): Promise<{ id: string; email: string }> {
  const id = `user_${Date.now()}`;
  const passwordHash = await bcrypt.hash(password, 10);
  const user: User = { id, email, passwordHash };
  users.set(email, user);
  return { id, email };
}

export async function loginUser(credentials: LoginCredentials): Promise<LoginResult> {
  const { email, password } = credentials;

  // 验证输入
  if (!email || !password) {
    return { success: false, error: 'Email and password are required' };
  }

  // 查找用户
  const user = users.get(email);
  if (!user) {
    return { success: false, error: 'Invalid credentials' };
  }

  // 验证密码
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidPassword) {
    return { success: false, error: 'Invalid credentials' };
  }

  // 生成 JWT
  const token = generateToken({ userId: user.id, email: user.email });

  return {
    success: true,
    token,
    user: { id: user.id, email: user.email },
  };
}

export function getUserByEmail(email: string): User | undefined {
  return users.get(email);
}

export function clearUsers(): void {
  users.clear();
}
