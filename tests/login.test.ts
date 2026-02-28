import { loginUser, registerUser, clearUsers, getUserByEmail } from '../src/auth/login';

describe('Login Module', () => {
  beforeEach(() => {
    clearUsers();
  });

  describe('registerUser', () => {
    it('should register a new user successfully', async () => {
      const result = await registerUser('test@example.com', 'password123');
      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('email', 'test@example.com');
    });

    it('should create user with hashed password', async () => {
      await registerUser('test@example.com', 'password123');
      const user = getUserByEmail('test@example.com');
      expect(user).toBeDefined();
      expect(user?.passwordHash).not.toBe('password123');
      expect(user?.passwordHash).toMatch(/^\$2[aby]\$/); // bcrypt hash format
    });
  });

  describe('loginUser', () => {
    beforeEach(async () => {
      await registerUser('user@example.com', 'correctpassword');
    });

    it('should login successfully with correct credentials', async () => {
      const result = await loginUser({
        email: 'user@example.com',
        password: 'correctpassword',
      });

      expect(result.success).toBe(true);
      expect(result.token).toBeDefined();
      expect(result.user).toEqual({
        id: expect.any(String),
        email: 'user@example.com',
      });
    });

    it('should fail with incorrect password', async () => {
      const result = await loginUser({
        email: 'user@example.com',
        password: 'wrongpassword',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid credentials');
      expect(result.token).toBeUndefined();
    });

    it('should fail with non-existent user', async () => {
      const result = await loginUser({
        email: 'nonexistent@example.com',
        password: 'somepassword',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid credentials');
    });

    it('should fail with missing email', async () => {
      const result = await loginUser({
        email: '',
        password: 'password',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Email and password are required');
    });

    it('should fail with missing password', async () => {
      const result = await loginUser({
        email: 'user@example.com',
        password: '',
      });

      expect(result.success).toBe(false);
      expect(result.error).toBe('Email and password are required');
    });
  });
});
