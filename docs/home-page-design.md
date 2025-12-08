# 首页小说管理功能设计文档

## 📋 概述

首页需要实现小说创建和列表展示功能，用户可以创建新小说并查看已创建的小说列表。

## 🎯 功能需求

### 1. 创建小说功能
- [ ] 用户可以创建新小说
- [ ] 小说基本信息：名称、描述
- [ ] 表单验证（名称必填等）
- [ ] 创建成功后刷新列表
- [ ] 创建成功后可以跳转到小说详情页

### 2. 小说列表展示
- [ ] 展示用户已创建的所有小说
- [ ] 显示小说基本信息：名称、描述、创建时间
- [ ] 支持分页（如果小说数量较多）
- [ ] 支持搜索/筛选功能
- [ ] 点击小说可以进入详情页或编辑页
- [ ] 支持删除小说功能

### 3. 交互体验
- [ ] 加载状态提示
- [ ] 错误提示处理
- [ ] 空状态展示（没有小说时的提示）
- [ ] 响应式设计（移动端适配）

## 📐 页面布局设计

### 布局结构

```
┌─────────────────────────────────────────────────┐
│                  Header/Navbar                   │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │         创建小说区域                      │   │
│  │  [创建新小说] 按钮或表单                   │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │         小说列表区域                      │   │
│  │  ┌──────────┐  ┌──────────┐  ┌────────┐│   │
│  │  │ 小说卡片1│  │ 小说卡片2│  │小说卡片3││   │
│  │  └──────────┘  └──────────┘  └────────┘│   │
│  │  ...                                    │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│                  Footer                          │
└─────────────────────────────────────────────────┘
```

### 创建小说区域

**方案 A：按钮触发模态框**
- 显示"创建新小说"按钮
- 点击后弹出模态框，包含创建表单
- 优点：不占用页面空间，体验流畅
- 缺点：需要额外的模态框组件

**方案 B：内联表单**
- 在列表上方显示展开/折叠的表单
- 点击"创建新小说"展开表单
- 优点：一目了然，无需弹窗
- 缺点：占用页面空间

**方案 C：独立页面**
- 点击按钮跳转到创建页面
- 创建完成后返回列表页
- 优点：表单空间充足
- 缺点：需要页面跳转

### 小说卡片设计

```
┌──────────────────────────────────────┐
│ 小说名称                              │
│ 创建时间：2024-01-01                 │
│ ──────────────────────────────────── │
│ 小说描述文本...                       │
│                                      │
│ [编辑]  [查看]  [删除]                │
└──────────────────────────────────────┘
```

**卡片信息：**
- 小说名称（标题）
- 小说描述（可选，最多显示 2-3 行，超出省略）
- 创建时间
- 操作按钮（查看、编辑、删除）

**卡片样式：**
- 卡片式设计，带阴影
- 支持 hover 效果
- 响应式网格布局

## 🔄 数据流程

### 创建小说流程

```
用户点击创建按钮
    ↓
显示创建表单
    ↓
用户填写表单（名称、描述）
    ↓
提交表单
    ↓
调用 API 创建小说
    ↓
创建成功
    ↓
刷新列表 / 跳转到详情页
```

### 获取小说列表流程

```
页面加载
    ↓
检查用户登录状态
    ↓
获取用户 ID
    ↓
调用 API 获取用户的小说列表
    ↓
展示列表
```

### 删除小说流程

```
用户点击删除按钮
    ↓
显示确认对话框
    ↓
用户确认
    ↓
调用 API 删除小说
    ↓
删除成功
    ↓
从列表中移除该小说
```

## 🔌 数据交互设计（使用 Supabase）

本项目将 Supabase 业务代码封装在 `server/noval.ts` 中，提供统一的业务函数接口。通过 RLS (Row Level Security) 策略确保数据安全性。

### 业务函数接口

所有小说相关的业务逻辑都封装在 `server/noval.ts` 文件中：

#### 1. 获取小说列表

```typescript
import { getNovalList } from '@/server/noval';

// 获取所有小说
const { data, count } = await getNovalList();

// 带搜索和分页
const { data, count } = await getNovalList({
  search: '关键词',
  page: 1,
  limit: 10,
});
```

**返回类型：**
```typescript
{
  data: NovalType[];
  count: number;  // 总数（用于分页）
}
```

#### 2. 获取单个小说

```typescript
import { getNovalById } from '@/server/noval';

const noval = await getNovalById(123);
```

**返回类型：** `NovalType`

#### 3. 创建小说

```typescript
import { createNoval } from '@/server/noval';
import { CreateNovalInput } from '@/types';

const newNoval = await createNoval({
  name: '小说名称',
  description: '小说描述', // 可选
});
```

**返回类型：** `NovalType`

**验证规则：**
- 用户必须已登录
- 小说名称不能为空
- 自动去除首尾空格

#### 4. 更新小说

```typescript
import { updateNoval } from '@/server/noval';
import { UpdateNovalInput } from '@/types';

const updatedNoval = await updateNoval(123, {
  name: '新名称', // 可选
  description: '新描述', // 可选
});
```

**返回类型：** `NovalType`

**验证规则：**
- 用户必须已登录
- 只能更新自己的小说
- 如果提供名称，不能为空

#### 5. 删除小说

```typescript
import { deleteNoval } from '@/server/noval';

const success = await deleteNoval(123);
```

**返回类型：** `boolean`

**验证规则：**
- 用户必须已登录
- 只能删除自己的小说

### 错误处理

所有函数都会抛出错误，需要在使用时进行 try-catch 处理：

```typescript
try {
  const noval = await createNoval({ name: '新小说' });
  console.log('创建成功', noval);
} catch (error) {
  console.error('创建失败', error.message);
  // 显示错误提示给用户
}
```

### 在组件中使用示例

```typescript
'use client';

import { useState, useEffect } from 'react';
import { getNovalList, createNoval, deleteNoval } from '@/server/noval';
import { NovalType, CreateNovalInput } from '@/types';

export default function HomePage() {
  const [novals, setNovals] = useState<NovalType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 加载小说列表
  useEffect(() => {
    loadNovals();
  }, []);

  const loadNovals = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await getNovalList();
      setNovals(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 创建小说
  const handleCreate = async (input: CreateNovalInput) => {
    try {
      const newNoval = await createNoval(input);
      setNovals([newNoval, ...novals]); // 添加到列表顶部
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 删除小说
  const handleDelete = async (id: number) => {
    try {
      await deleteNoval(id);
      setNovals(novals.filter(n => n.id !== id)); // 从列表中移除
    } catch (err: any) {
      setError(err.message);
    }
  };

  // ... 渲染组件
}
```

## 🎨 UI/UX 设计建议

### 创建表单字段

1. **小说名称** (必填)
   - 输入框
   - 最大长度：100 字符
   - 验证：不能为空，不能全是空格

2. **小说描述** (可选)
   - 多行文本输入框
   - 最大长度：500 字符
   - 显示字符计数

### 列表展示

1. **布局方式**
   - 桌面端：3-4 列网格布局
   - 平板：2 列
   - 手机：1 列

2. **排序方式**
   - 默认：按创建时间倒序（最新的在前）
   - 可选：按名称排序

3. **空状态**
   - 显示友好提示："还没有创建小说，点击上方按钮创建第一个吧！"
   - 显示创建按钮

### 交互细节

1. **加载状态**
   - 列表加载时显示骨架屏或加载动画
   - 创建时按钮显示 loading 状态

2. **错误处理**
   - 表单验证错误：在字段下方显示错误信息
   - API 错误：显示 toast 提示

3. **成功反馈**
   - 创建成功：显示成功提示
   - 删除成功：显示成功提示

## 🛠️ 技术实现方案

### 前端实现

1. **页面组件结构**
   ```
   app/home/page.tsx (客户端组件)
   ├── CreateNovalForm (创建表单组件)
   ├── NovalList (列表组件)
   │   └── NovalCard (卡片组件)
   └── EmptyState (空状态组件)

   server/
   └── noval.ts (业务逻辑封装)
   ```

2. **业务逻辑封装**

   所有 Supabase 业务代码封装在 `server/noval.ts` 中：
   - `getNovalList()` - 获取小说列表
   - `getNovalById()` - 获取单个小说
   - `createNoval()` - 创建小说
   - `updateNoval()` - 更新小说
   - `deleteNoval()` - 删除小说

3. **组件状态管理**
   - 使用 React useState 管理组件状态（列表数据、加载状态、错误信息）
   - 在组件中直接调用 `server/noval.ts` 中的函数
   - 所有数据验证和错误处理都在业务函数中完成

4. **使用示例**

   ```typescript
   'use client';
   import { useState, useEffect } from 'react';
   import { getNovalList, createNoval, deleteNoval } from '@/server/noval';
   import { NovalType, CreateNovalInput } from '@/types';

   export default function HomePage() {
     const [novals, setNovals] = useState<NovalType[]>([]);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
       loadNovals();
     }, []);

     const loadNovals = async () => {
       try {
         setLoading(true);
         const { data } = await getNovalList();
         setNovals(data);
       } catch (error: any) {
         // 处理错误
         console.error(error.message);
       } finally {
         setLoading(false);
       }
     };

     // ... 其他操作
   }
   ```

### 服务端实现（如需要 SSR）

如果需要在服务端获取数据（SSR），可以使用 Supabase Server Client：

```typescript
// app/novals/page.tsx (服务端组件)
import { createClient } from '@/lib/supabase/server';
import { NovalType } from '@/types';

export default async function NovalsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  const { data: novals } = await supabase
    .from('Noval')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return <NovalList initialNovals={novals || []} />;
}
```

### 数据库安全

1. **RLS (Row Level Security) 策略**
   - 所有数据操作通过 RLS 策略自动验证权限
   - 用户只能访问和操作自己的数据
   - 无需在应用层手动验证权限（但仍建议在关键操作中双重验证）

2. **权限控制**
   - 验证用户登录状态（在 hooks 中检查）
   - RLS 策略自动验证用户所有权
   - 客户端查询自动添加 `user_id` 过滤条件

### 数据库 RLS 策略

```sql
-- 允许用户查看自己的小说
CREATE POLICY "Users can view own novals"
  ON public.Noval FOR SELECT
  USING (auth.uid() = user_id);

-- 允许用户创建小说
CREATE POLICY "Users can create own novals"
  ON public.Noval FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 允许用户更新自己的小说
CREATE POLICY "Users can update own novals"
  ON public.Noval FOR UPDATE
  USING (auth.uid() = user_id);

-- 允许用户删除自己的小说
CREATE POLICY "Users can delete own novals"
  ON public.Noval FOR DELETE
  USING (auth.uid() = user_id);
```

## 📝 待确认事项

### 功能相关
- [ ] 创建小说的方式（模态框/内联表单/独立页面）
- [ ] 是否需要小说封面图片上传功能？
- [ ] 是否需要小说分类/标签功能？
- [ ] 是否需要小说统计信息（章节数、角色数等）？
- [ ] 是否需要批量操作功能（批量删除等）？

### 设计相关
- [ ] 卡片布局样式偏好（网格/列表）
- [ ] 颜色主题偏好
- [ ] 是否需要筛选/排序功能？
- [ ] 是否需要搜索功能？

### 技术相关
- [ ] 是否需要服务端渲染（SSR）？
- [ ] 是否需要实时更新（Supabase Realtime）？
- [ ] 分页策略（无限滚动/传统分页）？
- [ ] 是否需要数据缓存策略？

### 权限相关
- [ ] 是否需要小说分享功能（公开/私有）？
- [ ] 是否需要协作编辑功能？
- [ ] 是否需要小说模板功能？

## 📋 开发任务清单

### 第一阶段：基础功能
- [ ] 创建 `server/noval.ts` 业务函数
- [ ] 实现创建小说功能
- [ ] 实现获取小说列表功能
- [ ] 实现删除小说功能
- [ ] 创建基础 UI 组件

### 第二阶段：完善体验
- [ ] 添加表单验证
- [ ] 添加加载状态
- [ ] 添加错误处理
- [ ] 添加空状态展示
- [ ] 优化响应式设计

### 第三阶段：高级功能
- [ ] 添加搜索功能
- [ ] 添加排序功能
- [ ] 添加分页功能
- [ ] 添加编辑功能
- [ ] 添加实时订阅功能（Supabase Realtime）
- [ ] 优化性能
- [ ] 添加数据缓存策略

## 🔗 相关文件

- 类型定义：`types/noval.ts`
- 页面文件：`app/home/page.tsx`
- 业务逻辑：`server/noval.ts`
- Supabase 客户端：`lib/supabase/client.ts`
- 数据库文档：`docs/database.md`

---

**文档版本：** v1.0  
**创建日期：** 2024-01-XX  
**最后更新：** 2024-01-XX

请在下方补充您的需求和偏好，我会根据您的反馈调整设计方案。

