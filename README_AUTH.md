# Supabase 认证系统使用指南

这是一个使用 Supabase 构建的完整认证系统，包含登录、注册、密码重置等功能。

## 📁 文件结构

```
app/
├── auth/
│   ├── login/page.tsx          # 登录页面
│   ├── register/page.tsx       # 注册页面
│   ├── reset-password/page.tsx # 重置密码页面
│   ├── update-password/page.tsx # 更新密码页面
│   └── callback/route.ts       # OAuth 回调处理
├── profile/page.tsx            # 用户资料页面（受保护）
└── protected/page.tsx          # 受保护页面示例

components/
└── auth/
    ├── UserMenu.tsx            # 用户菜单组件
    ├── ProtectedRoute.tsx      # 路由保护组件
    ├── AuthGuard.tsx           # 认证守卫组件
    ├── LogoutButton.tsx        # 登出按钮组件
    └── index.ts                # 组件导出

lib/
└── supabase/
    ├── client.ts               # 客户端 Supabase 实例
    ├── server.ts               # 服务端 Supabase 实例
    └── middleware.ts           # 路由保护中间件
```

## 🚀 功能特性

### 1. 用户认证
- ✅ 邮箱密码登录
- ✅ 邮箱密码注册
- ✅ Google OAuth 登录
- ✅ 密码重置
- ✅ 自动 Session 管理

### 2. 路由保护
- ✅ 中间件级别的路由保护
- ✅ 组件级别的路由保护
- ✅ 自动重定向未认证用户

### 3. UI 组件
- ✅ 响应式设计
- ✅ 深色模式支持
- ✅ 现代化的用户界面
- ✅ 加载状态和错误处理

## 📝 使用说明

### 1. 环境配置

确保在 `.env.local` 文件中配置了 Supabase 凭证：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY=your_supabase_anon_key
```

### 2. 基本使用

#### 使用 ProtectedRoute 保护页面

```tsx
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function MyProtectedPage() {
  return (
    <ProtectedRoute>
      <div>这是受保护的内容</div>
    </ProtectedRoute>
  );
}
```

#### 使用 AuthGuard 条件渲染

```tsx
import AuthGuard from '@/components/auth/AuthGuard';

export default function MyComponent() {
  return (
    <div>
      <AuthGuard 
        fallback={<div>请先登录</div>}
      >
        <div>登录后才能看到的内容</div>
      </AuthGuard>
      
      <AuthGuard 
        requireAuth={false}
        fallback={<div>您已登录</div>}
      >
        <div>未登录时才能看到的内容</div>
      </AuthGuard>
    </div>
  );
}
```

#### 使用 UserMenu 组件

```tsx
import UserMenu from '@/components/auth/UserMenu';

export default function Navbar() {
  return (
    <nav>
      <div className="flex justify-between items-center">
        <div>Logo</div>
        <UserMenu />
      </div>
    </nav>
  );
}
```

#### 使用 Supabase Hook

```tsx
'use client';

import { useSupabase } from '@/components/SupabaseProvider';

export default function MyComponent() {
  const { user, session, loading, supabase } = useSupabase();
  
  if (loading) {
    return <div>加载中...</div>;
  }
  
  if (!user) {
    return <div>请先登录</div>;
  }
  
  return <div>欢迎，{user.email}</div>;
}
```

### 3. 路由保护配置

在 `lib/supabase/middleware.ts` 中配置需要保护的路由：

```typescript
// 定义需要保护的路由
const protectedRoutes = ['/protected', '/home', '/profile', '/settings'];

// 定义公开的认证相关路由
const authRoutes = ['/auth/login', '/auth/register', '/auth/reset-password'];
```

### 4. 登出功能

```tsx
import LogoutButton from '@/components/auth/LogoutButton';

export default function MyComponent() {
  return (
    <LogoutButton className="custom-class">
      退出登录
    </LogoutButton>
  );
}
```

## 🎨 页面预览

### 登录页面
- 路由: `/auth/login`
- 功能: 邮箱密码登录、Google OAuth、记住我、忘记密码链接

### 注册页面
- 路由: `/auth/register`
- 功能: 邮箱密码注册、密码确认、服务条款同意、Google OAuth

### 密码重置页面
- 路由: `/auth/reset-password`
- 功能: 发送密码重置邮件

### 更新密码页面
- 路由: `/auth/update-password`
- 功能: 设置新密码（通过邮件链接访问）

### 个人资料页面
- 路由: `/profile`
- 功能: 显示用户信息、用户菜单

## 🔒 安全性

1. **密码验证**: 最少 6 个字符
2. **CSRF 保护**: 通过 Supabase 自动处理
3. **Session 管理**: 自动刷新和验证
4. **XSS 保护**: React 默认转义
5. **路由保护**: 中间件和组件双重保护

## 📚 API 参考

### useSupabase Hook

```typescript
const { 
  supabase,  // Supabase 客户端实例
  session,   // 当前 Session
  user,      // 当前用户
  loading    // 加载状态
} = useSupabase();
```

### ProtectedRoute Props

```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;  // 默认: '/auth/login'
}
```

### AuthGuard Props

```typescript
interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requireAuth?: boolean;  // 默认: true
}
```

## 🛠️ 自定义

### 修改主题颜色

在各个页面中修改 Tailwind 类名即可：

```tsx
// 登录页面使用 indigo 主题
className="bg-indigo-600 hover:bg-indigo-700"

// 注册页面使用 purple 主题
className="bg-purple-600 hover:bg-purple-700"

// 可以修改为其他颜色
className="bg-blue-600 hover:bg-blue-700"
```

### 添加更多 OAuth 提供商

```tsx
const handleGithubLogin = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });
};
```

## 📖 更多资源

- [Supabase 文档](https://supabase.com/docs)
- [Supabase Auth 文档](https://supabase.com/docs/guides/auth)
- [Next.js 文档](https://nextjs.org/docs)

## ⚠️ 注意事项

1. 确保在 Supabase 控制台中配置了正确的重定向 URL
2. OAuth 提供商需要在 Supabase 控制台中启用
3. 邮箱验证功能需要在 Supabase 设置中配置
4. 生产环境需要配置自定义邮件模板

## 🐛 故障排除

### 问题: 用户登录后被重定向到错误的页面
**解决方案**: 检查 `middleware.ts` 中的路由配置

### 问题: OAuth 登录失败
**解决方案**: 
1. 检查 Supabase 控制台中的 OAuth 提供商配置
2. 确认重定向 URL 正确
3. 检查 OAuth 提供商的应用配置

### 问题: 邮件没有发送
**解决方案**: 
1. 检查 Supabase 邮件设置
2. 确认 SMTP 配置正确
3. 查看 Supabase 日志

## 📄 许可

MIT

