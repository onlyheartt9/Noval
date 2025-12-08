'use client';

import { useState } from 'react';
import { Button, Input, Textarea, Select, List, ListItem, Form, FormGroup } from '@/components/ui';

export default function UIShowcasePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectOptions = [
    { value: '', label: '请选择角色' },
    { value: 'admin', label: '管理员' },
    { value: 'user', label: '普通用户' },
    { value: 'editor', label: '编辑' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name) {
      newErrors.name = '请输入姓名';
    }
    if (!formData.email) {
      newErrors.email = '请输入邮箱';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    if (!formData.role) {
      newErrors.role = '请选择角色';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert('表单提交成功！');
      console.log('Form Data:', formData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 p-8">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            UI 组件展示
          </h1>
          <p className="text-lg text-muted-foreground">一套现代化、精美的基础组件库</p>
        </div>

        {/* Button 组件展示 */}
        <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Button 按钮</h2>
            <p className="text-muted-foreground">多种样式和尺寸的按钮组件，支持渐变、阴影和动画效果</p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">变体 Variants</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="default">Default</Button>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="success">Success</Button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">尺寸 Sizes</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">小按钮</Button>
                <Button size="md">中等按钮</Button>
                <Button size="lg">大按钮</Button>
                <Button size="icon" aria-label="图标按钮">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">状态 States</h3>
              <div className="flex flex-wrap gap-3">
                <Button isLoading>加载中</Button>
                <Button disabled>已禁用</Button>
                <Button
                  leftIcon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  }
                >
                  左侧图标
                </Button>
                <Button
                  rightIcon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  }
                >
                  右侧图标
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Input 组件展示 */}
        <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Input 输入框</h2>
            <p className="text-muted-foreground">精致的输入框组件，支持图标、验证和辅助文本</p>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="基础输入框"
                placeholder="请输入内容"
                helperText="这是一个辅助文本"
              />

              <Input
                label="带图标的输入框"
                placeholder="搜索..."
                leftIcon={
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />

              <Input
                type="email"
                label="邮箱输入"
                placeholder="your@email.com"
                required
              />

              <Input
                type="password"
                label="密码输入"
                placeholder="••••••••"
                error="密码长度至少 8 位"
              />
            </div>
          </div>
        </div>

        {/* Select 组件展示 */}
        <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Select 选择器</h2>
            <p className="text-muted-foreground">美观的下拉选择组件，支持自定义样式和验证</p>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="基础选择器"
                options={selectOptions}
                placeholder="请选择..."
                helperText="从下拉列表中选择一个选项"
              />

              <Select
                label="必填选择器"
                options={selectOptions}
                placeholder="请选择..."
                required
                error={errors.role}
              />
            </div>
          </div>
        </div>

        {/* List 组件展示 */}
        <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">List 列表</h2>
            <p className="text-muted-foreground">灵活的列表组件，支持多种样式和交互状态</p>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">默认列表</h3>
              <List variant="bordered">
                <ListItem>列表项 1</ListItem>
                <ListItem active>当前选中的项</ListItem>
                <ListItem>列表项 3</ListItem>
              </List>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">可点击列表</h3>
              <List variant="bordered">
                <ListItem
                  clickable
                  leftIcon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                >
                  用户设置
                </ListItem>
                <ListItem
                  clickable
                  leftIcon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  }
                  rightIcon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  }
                >
                  系统设置
                </ListItem>
                <ListItem
                  clickable
                  leftIcon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  }
                >
                  安全设置
                </ListItem>
              </List>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">分割列表</h3>
              <List variant="divided">
                <ListItem>第一章</ListItem>
                <ListItem>第二章</ListItem>
                <ListItem>第三章</ListItem>
              </List>
            </div>
          </div>
        </div>

        {/* Form 组件展示 */}
        <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Form 表单</h2>
            <p className="text-muted-foreground">完整的表单示例，展示组件组合使用</p>
          </div>
          <Form onSubmit={handleSubmit} className="max-w-2xl">
            <FormGroup>
              <Input
                label="姓名"
                placeholder="请输入您的姓名"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                error={errors.name}
              />
            </FormGroup>

            <FormGroup>
              <Input
                type="email"
                label="邮箱"
                placeholder="your@email.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={errors.email}
                helperText="我们将使用此邮箱与您联系"
              />
            </FormGroup>

            <FormGroup>
              <Select
                label="角色"
                options={selectOptions}
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                error={errors.role}
              />
            </FormGroup>

            <FormGroup>
              <Textarea
                label="描述"
                placeholder="请输入描述信息"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                helperText="请输入详细的描述信息"
              />
            </FormGroup>

            <div className="flex gap-3">
              <Button type="submit" variant="primary">
                提交表单
              </Button>
              <Button type="button" variant="outline" onClick={() => setFormData({ name: '', email: '', role: '', description: '' })}>
                重置
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}

