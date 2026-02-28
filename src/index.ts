import express from 'express';
import { loginUser, registerUser } from './auth/login';
import { authMiddleware, AuthenticatedRequest } from './middleware/auth';

const app = express();
app.use(express.json());

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 注册接口
app.post('/auth/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await registerUser(email, password);
    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// 登录接口
app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser({ email, password });

    if (result.success) {
      res.json({
        message: 'Login successful',
        token: result.token,
        user: result.user,
      });
    } else {
      res.status(401).json({ error: result.error });
    }
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// 受保护路由示例
app.get('/api/profile', authMiddleware, (req: AuthenticatedRequest, res) => {
  res.json({
    message: 'Protected data accessed successfully',
    user: req.user,
  });
});

// 公开路由
app.get('/api/public', (req, res) => {
  res.json({ message: 'This is public data' });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
