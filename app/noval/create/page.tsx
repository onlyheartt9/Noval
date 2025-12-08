'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSupabase } from '@/components/SupabaseProvider';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button, Input, Textarea, Form, FormGroup } from '@/components/ui';
import { CreateNovalInput } from '@/types';
import { createNoval } from '@/server/noval';

export default function CreateNovalPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useSupabase();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateNovalInput>({
    name: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 验证名称
      if (!formData.name || formData.name.trim().length === 0) {
        setError('小说名称不能为空');
        setLoading(false);
        return;
      }

      const newNoval = await createNoval({
        name: formData.name || '',
        description: formData.description || null,
      });

      // 创建成功后跳转到首页或小说详情页
      router.push('/home');
    } catch (err: any) {
      setError(err.message || '创建失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              创建新小说
            </h1>
            <p className="text-lg text-muted-foreground">
              填写小说信息，开始您的创作之旅
            </p>
          </div>

          {/* 表单卡片 */}
          <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-8">
            <Form onSubmit={handleSubmit} spacing="lg">
              <FormGroup>
                <Input
                  label="小说名称"
                  placeholder="请输入小说名称"
                  required
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  maxLength={100}
                  disabled={loading}
                  helperText="最大长度 100 字符"
                />
              </FormGroup>

              <FormGroup>
                <Textarea
                  label="小说描述"
                  placeholder="请输入小说描述（可选）"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={6}
                  maxLength={500}
                  disabled={loading}
                  helperText={`${(formData.description?.length || 0)}/500 字符`}
                />
              </FormGroup>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{error}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={loading}
                  disabled={loading}
                  className="flex-1"
                  leftIcon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  }
                >
                  创建小说
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  取消
                </Button>
              </div>
            </Form>
          </div>

          {/* 提示信息 */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>创建后您可以随时编辑小说信息和添加内容</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

