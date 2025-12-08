# UI 组件库文档

一套统一的基础组件样式库，基于 Tailwind CSS 构建，支持深色模式。

## 📦 组件列表

- [Button 按钮](#button-按钮)
- [Input 输入框](#input-输入框)
- [Select 选择器](#select-选择器)
- [List 列表](#list-列表)
- [Form 表单](#form-表单)

## 🚀 快速开始

### 导入组件

```tsx
import { Button, Input, Select, List, ListItem, Form } from '@/components/ui';
```

### 查看组件展示

访问 `/ui-showcase` 页面查看所有组件的实际效果。

---

## Button 按钮

### 基础用法

```tsx
import { Button } from '@/components/ui';

<Button>点击我</Button>
<Button variant="primary">主要按钮</Button>
<Button variant="danger">危险操作</Button>
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | `'default' \| 'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger' \| 'success'` | `'default'` | 按钮样式变体 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | 按钮尺寸 |
| `isLoading` | `boolean` | `false` | 是否显示加载状态 |
| `leftIcon` | `React.ReactNode` | - | 左侧图标 |
| `rightIcon` | `React.ReactNode` | - | 右侧图标 |
| `disabled` | `boolean` | `false` | 是否禁用 |

### 变体示例

```tsx
<Button variant="default">默认</Button>
<Button variant="primary">主要</Button>
<Button variant="secondary">次要</Button>
<Button variant="outline">轮廓</Button>
<Button variant="ghost">幽灵</Button>
<Button variant="danger">危险</Button>
<Button variant="success">成功</Button>
```

### 尺寸示例

```tsx
<Button size="sm">小按钮</Button>
<Button size="md">中等按钮</Button>
<Button size="lg">大按钮</Button>
<Button size="icon">
  <Icon />
</Button>
```

### 图标按钮

```tsx
<Button
  leftIcon={<PlusIcon />}
>
  添加
</Button>

<Button
  rightIcon={<ArrowRightIcon />}
>
  下一步
</Button>
```

### 加载状态

```tsx
<Button isLoading>保存中...</Button>
```

---

## Input 输入框

### 基础用法

```tsx
import { Input } from '@/components/ui';

<Input label="姓名" placeholder="请输入姓名" />
<Input type="email" label="邮箱" required />
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | `string` | - | 标签文本 |
| `error` | `string` | - | 错误信息 |
| `helperText` | `string` | - | 辅助文本 |
| `leftIcon` | `React.ReactNode` | - | 左侧图标 |
| `rightIcon` | `React.ReactNode` | - | 右侧图标 |
| `fullWidth` | `boolean` | `false` | 是否全宽 |

### 基础输入

```tsx
<Input
  label="用户名"
  placeholder="请输入用户名"
  helperText="用户名将用于显示"
/>
```

### 带图标输入

```tsx
<Input
  label="搜索"
  placeholder="搜索..."
  leftIcon={<SearchIcon />}
/>

<Input
  type="password"
  label="密码"
  rightIcon={<EyeIcon />}
/>
```

### 错误状态

```tsx
<Input
  label="邮箱"
  type="email"
  error="请输入有效的邮箱地址"
/>
```

### 必填字段

```tsx
<Input
  label="姓名"
  placeholder="请输入姓名"
  required
/>
```

---

## Select 选择器

### 基础用法

```tsx
import { Select, type SelectOption } from '@/components/ui';

const options: SelectOption[] = [
  { value: 'option1', label: '选项 1' },
  { value: 'option2', label: '选项 2' },
  { value: 'option3', label: '选项 3', disabled: true },
];

<Select
  label="选择选项"
  options={options}
  placeholder="请选择..."
/>
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `label` | `string` | - | 标签文本 |
| `options` | `SelectOption[]` | - | 选项列表 |
| `placeholder` | `string` | `'请选择...'` | 占位符 |
| `error` | `string` | - | 错误信息 |
| `helperText` | `string` | - | 辅助文本 |
| `fullWidth` | `boolean` | `false` | 是否全宽 |

### SelectOption 类型

```typescript
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
```

### 使用示例

```tsx
const roles = [
  { value: '', label: '请选择角色' },
  { value: 'admin', label: '管理员' },
  { value: 'user', label: '普通用户' },
];

<Select
  label="角色"
  options={roles}
  required
  error={errors.role}
/>
```

---

## List 列表

### 基础用法

```tsx
import { List, ListItem } from '@/components/ui';

<List variant="bordered">
  <ListItem>列表项 1</ListItem>
  <ListItem active>当前选中</ListItem>
  <ListItem>列表项 3</ListItem>
</List>
```

### List Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `variant` | `'default' \| 'bordered' \| 'divided'` | `'default'` | 列表样式 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 列表尺寸 |

### ListItem Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `leftIcon` | `React.ReactNode` | - | 左侧图标 |
| `rightIcon` | `React.ReactNode` | - | 右侧图标 |
| `active` | `boolean` | `false` | 是否激活 |
| `clickable` | `boolean` | `false` | 是否可点击 |

### 样式变体

```tsx
{/* 默认样式 */}
<List>
  <ListItem>项目 1</ListItem>
</List>

{/* 带边框 */}
<List variant="bordered">
  <ListItem>项目 1</ListItem>
</List>

{/* 分割线 */}
<List variant="divided">
  <ListItem>项目 1</ListItem>
  <ListItem>项目 2</ListItem>
</List>
```

### 可点击列表

```tsx
<List variant="bordered">
  <ListItem
    clickable
    leftIcon={<UserIcon />}
    onClick={() => handleClick('user')}
  >
    用户设置
  </ListItem>
  <ListItem
    clickable
    leftIcon={<SettingsIcon />}
    rightIcon={<ArrowIcon />}
    onClick={() => handleClick('settings')}
  >
    系统设置
  </ListItem>
</List>
```

### 激活状态

```tsx
<ListItem active>当前选中的项</ListItem>
```

---

## Form 表单

### 基础用法

```tsx
import {
  Form,
  FormGroup,
  FormSection,
  FormLabel,
  FormError,
  FormHelperText,
} from '@/components/ui';
import { Input, Button } from '@/components/ui';

<Form onSubmit={handleSubmit} spacing="md">
  <FormSection title="用户信息" description="填写您的基本信息">
    <FormGroup>
      <Input
        label="姓名"
        required
        error={errors.name}
      />
      <FormHelperText>请输入您的真实姓名</FormHelperText>
    </FormGroup>

    <FormGroup>
      <Input
        type="email"
        label="邮箱"
        required
        error={errors.email}
      />
    </FormGroup>
  </FormSection>

  <div className="flex gap-3">
    <Button type="submit">提交</Button>
    <Button type="button" variant="outline">取消</Button>
  </div>
</Form>
```

### Form Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `fullWidth` | `boolean` | `false` | 是否全宽 |
| `spacing` | `'sm' \| 'md' \| 'lg'` | `'md'` | 表单项间距 |

### FormGroup Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `fullWidth` | `boolean` | `false` | 是否全宽 |
| `inline` | `boolean` | `false` | 是否行内布局 |

### FormSection Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | - | 标题 |
| `description` | `string` | - | 描述 |

### FormLabel Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `required` | `boolean` | `false` | 是否必填 |
| `error` | `boolean` | `false` | 是否错误状态 |

### 完整示例

```tsx
'use client';

import { useState } from 'react';
import {
  Form,
  FormGroup,
  FormSection,
  Button,
  Input,
  Select,
} from '@/components/ui';

export default function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 验证逻辑
    // 提交表单
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormSection title="基本信息">
        <FormGroup>
          <Input
            label="姓名"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
            required
          />
        </FormGroup>

        <FormGroup>
          <Input
            type="email"
            label="邮箱"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
          />
        </FormGroup>

        <FormGroup>
          <Select
            label="角色"
            options={[
              { value: 'admin', label: '管理员' },
              { value: 'user', label: '用户' },
            ]}
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            error={errors.role}
            required
          />
        </FormGroup>
      </FormSection>

      <div className="flex gap-3">
        <Button type="submit" variant="primary">
          提交
        </Button>
        <Button type="button" variant="outline">
          取消
        </Button>
      </div>
    </Form>
  );
}
```

---

## 🎨 设计规范

### 颜色系统

组件使用 Tailwind CSS 的颜色变量系统，支持自动深色模式切换：

- **Primary**: 主要操作（indigo-600）
- **Secondary**: 次要操作（gray-100）
- **Danger**: 危险操作（red-600）
- **Success**: 成功操作（green-600）

### 间距规范

- **sm**: `space-y-3` (12px)
- **md**: `space-y-4` (16px)
- **lg**: `space-y-6` (24px)

### 圆角规范

- **sm**: `rounded-md` (6px)
- **md**: `rounded-lg` (8px)
- **lg**: `rounded-lg` (8px)

### 字体大小

- **sm**: `text-sm` (14px)
- **md**: `text-base` (16px)
- **lg**: `text-lg` (18px)

---

## 🌙 深色模式

所有组件自动支持深色模式，无需额外配置。系统会根据用户系统偏好或手动切换自动应用。

---

## ♿ 无障碍访问

- 所有交互元素都支持键盘导航
- 按钮和链接都有适当的 ARIA 标签
- 表单字段都有关联的标签
- 错误信息有明确的视觉和文本提示

---

## 📝 最佳实践

### 1. 表单验证

```tsx
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  if (!formData.email) {
    newErrors.email = '邮箱是必填项';
  }
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### 2. 加载状态

```tsx
<Button isLoading={isSubmitting} disabled={isSubmitting}>
  提交
</Button>
```

### 3. 错误处理

```tsx
<Input
  label="邮箱"
  error={errors.email}
  helperText={!errors.email ? '我们将使用此邮箱与您联系' : undefined}
/>
```

### 4. 条件渲染

```tsx
{errors.email && <FormError>{errors.email}</FormError>}
{!errors.email && helperText && <FormHelperText>{helperText}</FormHelperText>}
```

---

## 🔧 自定义样式

所有组件都支持通过 `className` prop 自定义样式：

```tsx
<Button className="w-full max-w-md">
  自定义宽度
</Button>

<Input className="border-2 border-blue-500" />
```

---

## 📚 更多资源

- 查看组件展示页面：`/ui-showcase`
- Tailwind CSS 文档：https://tailwindcss.com/docs
- React 文档：https://react.dev

