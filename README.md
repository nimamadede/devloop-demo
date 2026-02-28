# DevLoop Demo - 用户登录功能

🔄 通过 DevLoop 闭环开发体系自动生成的项目

## 功能概述

实现完整的用户认证系统，包括：
- ✅ 邮箱+密码登录
- ✅ JWT token 生成和验证
- ✅ 受保护路由访问控制
- ✅ 完整的测试覆盖

## 技术栈

- **后端**: Node.js + Express + TypeScript
- **认证**: JWT (jsonwebtoken) + bcryptjs
- **测试**: Jest + Supertest

## 项目结构

```
src/
├── auth/
│   ├── jwt.ts          # JWT 生成/验证
│   └── login.ts        # 登录逻辑
├── middleware/
│   └── auth.ts         # 认证中间件
└── index.ts            # Express 应用入口

tests/
├── jwt.test.ts         # JWT 模块测试
├── login.test.ts       # 登录逻辑测试
└── auth.test.ts        # 认证中间件测试
```

## 快速开始

```bash
# 安装依赖
npm install

# 运行测试
npm test

# 编译 TypeScript
npm run build

# 启动开发服务器
npm run dev
```

## API 端点

### 公开端点

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/health` | 健康检查 |
| GET | `/api/public` | 公开数据 |
| POST | `/auth/register` | 用户注册 |
| POST | `/auth/login` | 用户登录 |

### 受保护端点

| 方法 | 端点 | 描述 | 需要 Token |
|------|------|------|------------|
| GET | `/api/profile` | 用户资料 | ✅ |

## 使用示例

### 1. 注册用户
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

### 2. 登录获取 Token
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

### 3. 访问受保护路由
```bash
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer <your_token>"
```

## 测试覆盖

```
✓ JWT Module
  ✓ generateToken - 生成有效令牌
  ✓ verifyToken - 验证有效令牌
  ✓ verifyToken - 拒绝无效令牌
  ✓ decodeToken - 解码令牌

✓ Login Module
  ✓ registerUser - 成功注册用户
  ✓ loginUser - 成功登录
  ✓ loginUser - 密码错误返回 401
  ✓ loginUser - 用户不存在

✓ Auth Middleware
  ✓ 公开路由无需认证
  ✓ 受保护路由拒绝无 Token 请求
  ✓ 受保护路由接受有效 Token
```

## 环境变量

| 变量 | 默认值 | 描述 |
|------|--------|------|
| `JWT_SECRET` | `dev-secret-key-change-in-production` | JWT 签名密钥 |
| `JWT_EXPIRES_IN` | `24h` | Token 过期时间 |
| `PORT` | `3000` | 服务器端口 |

## DevLoop 关联

- **Notion 任务**: https://www.notion.so/315bb99f-ffa2-81bf-b722-ea79bb05a447
- **Slack Thread**: https://slack.com/archives/D0AHMM6G6F6/p1772291792841509
- **GitHub PR**: (待创建)

---

由 OpenClaw DevLoop 自动生成
