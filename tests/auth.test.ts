import request from 'supertest';
import app from '../src/index';
import { clearUsers } from '../src/auth/login';

describe('Auth Middleware', () => {
  beforeEach(() => {
    clearUsers();
  });

  describe('Public Routes', () => {
    it('should access public route without token', async () => {
      const response = await request(app).get('/api/public');
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('This is public data');
    });

    it('should access health endpoint', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('ok');
    });
  });

  describe('Protected Routes', () => {
    it('should reject request without authorization header', async () => {
      const response = await request(app).get('/api/profile');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Authorization header required');
    });

    it('should reject request with invalid token format', async () => {
      const response = await request(app)
        .get('/api/profile')
        .set('Authorization', 'InvalidToken');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Invalid authorization format. Use: Bearer <token>');
    });

    it('should reject request with expired/invalid token', async () => {
      const response = await request(app)
        .get('/api/profile')
        .set('Authorization', 'Bearer invalid-token');
      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Invalid or expired token');
    });

    it('should access protected route with valid token', async () => {
      // 先注册和登录获取 token
      await request(app)
        .post('/auth/register')
        .send({ email: 'test@example.com', password: 'password123' });

      const loginResponse = await request(app)
        .post('/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });

      const token = loginResponse.body.token;
      expect(token).toBeDefined();

      // 使用 token 访问受保护路由
      const profileResponse = await request(app)
        .get('/api/profile')
        .set('Authorization', `Bearer ${token}`);

      expect(profileResponse.status).toBe(200);
      expect(profileResponse.body.message).toBe('Protected data accessed successfully');
      expect(profileResponse.body.user).toHaveProperty('email', 'test@example.com');
    });
  });

  describe('Auth Endpoints', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({ email: 'newuser@example.com', password: 'password123' });

      expect(response.status).toBe(201);
      expect(response.body.message).toBe('User registered successfully');
      expect(response.body.user).toHaveProperty('email', 'newuser@example.com');
    });

    it('should reject registration without email', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({ password: 'password123' });

      expect(response.status).toBe(400);
    });

    it('should login with valid credentials', async () => {
      await request(app)
        .post('/auth/register')
        .send({ email: 'login@example.com', password: 'password123' });

      const response = await request(app)
        .post('/auth/login')
        .send({ email: 'login@example.com', password: 'password123' });

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Login successful');
      expect(response.body.token).toBeDefined();
    });

    it('should reject login with invalid credentials', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({ email: 'nonexistent@example.com', password: 'wrongpassword' });

      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Invalid credentials');
    });
  });
});
