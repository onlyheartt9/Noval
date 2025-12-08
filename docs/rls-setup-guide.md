# RLS (Row Level Security) 策略配置指南

## 🔍 问题说明

如果您遇到以下错误：
```
new row violates row-level security policy for table "Noval"
```

这是因为 Supabase 的 `Noval` 表启用了 RLS（行级安全），但还没有创建允许操作的策略。

## 📋 解决步骤

### 方法一：快速解决（允许所有已登录用户操作）

如果您希望所有已登录用户都能创建、查看、更新和删除小说，执行以下步骤：

1. **登录 Supabase Dashboard**
   - 访问 https://app.supabase.com
   - 选择您的项目

2. **打开 SQL Editor**
   - 在左侧菜单点击 "SQL Editor"
   - 点击 "New query"

3. **执行以下 SQL**

```sql
-- 启用 RLS（如果还没启用）
ALTER TABLE public.Noval ENABLE ROW LEVEL SECURITY;

-- 允许所有已登录用户查看所有小说
CREATE POLICY "Authenticated users can view all novals"
  ON public.Noval FOR SELECT
  TO authenticated
  USING (true);

-- 允许所有已登录用户创建小说
CREATE POLICY "Authenticated users can create novals"
  ON public.Noval FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- 允许所有已登录用户更新所有小说
CREATE POLICY "Authenticated users can update all novals"
  ON public.Noval FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 允许所有已登录用户删除所有小说
CREATE POLICY "Authenticated users can delete all novals"
  ON public.Noval FOR DELETE
  TO authenticated
  USING (true);
```

### 方法二：用户隔离（推荐用于生产环境）

如果您希望每个用户只能操作自己的小说，需要：

1. **添加 user_id 字段**

```sql
-- 添加 user_id 字段
ALTER TABLE public.Noval 
ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id);

-- 为现有数据设置 user_id（如果有）
-- UPDATE public.Noval SET user_id = '你的用户ID' WHERE user_id IS NULL;
```

2. **更新类型定义**

在 `types/noval.ts` 中添加 `user_id` 字段（如果还没有）

3. **创建基于 user_id 的策略**

```sql
-- 启用 RLS
ALTER TABLE public.Noval ENABLE ROW LEVEL SECURITY;

-- 允许用户查看自己的小说
CREATE POLICY "Users can view own novals"
  ON public.Noval FOR SELECT
  USING (auth.uid() = user_id);

-- 允许用户创建自己的小说
CREATE POLICY "Users can create own novals"
  ON public.Noval FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 允许用户更新自己的小说
CREATE POLICY "Users can update own novals"
  ON public.Noval FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 允许用户删除自己的小说
CREATE POLICY "Users can delete own novals"
  ON public.Noval FOR DELETE
  USING (auth.uid() = user_id);
```

4. **更新代码**

需要在 `server/noval.ts` 中的 `createNoval` 函数中添加 `user_id`：

```typescript
const { data, error } = await supabase
  .from('Noval')
  .insert({
    name: input.name.trim(),
    description: input.description?.trim() || null,
    user_id: user.id,  // 添加这一行
  })
  .select()
  .single();
```

## 🎯 推荐方案

**对于开发阶段**：使用方法一（快速解决），允许所有已登录用户操作。

**对于生产环境**：使用方法二（用户隔离），确保数据安全性。

## ✅ 验证

执行策略后，尝试创建小说，应该能够成功。如果仍有问题，检查：

1. 用户是否已登录
2. RLS 是否已启用
3. 策略是否正确创建（在 Supabase Dashboard 的 Table Editor → Policies 中查看）
4. user_id 字段是否正确添加（如果使用方法二）

## 📝 注意事项

- 策略创建后立即生效
- 如果修改了表结构（如添加 user_id），需要重启应用或清除缓存
- 可以通过 Supabase Dashboard 的 "Table Editor" → "Policies" 查看和管理策略

