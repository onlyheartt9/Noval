'use client';

import { useState } from 'react';
import { Button, Input, Textarea, Form, FormGroup } from '@/components/ui';
import { CreateNovalInput } from '@/types';
import { createNoval } from '@/server/noval';

interface CreateNovalFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  defaultExpanded?: boolean;
}

export default function CreateNovalForm({ 
  onSuccess, 
  onCancel,
  defaultExpanded = false,
}: CreateNovalFormProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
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

      await createNoval({
        name: formData.name || '',
        description: formData.description || null,
      });
      // 重置表单
      setFormData({ name: '', description: '' });
      setIsExpanded(false);
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || '创建失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '' });
    setError(null);
    setIsExpanded(false);
    onCancel?.();
  };

  if (!isExpanded) {
    return (
      <div className="flex justify-center mb-8">
        <Button
          variant="primary"
          size="lg"
          leftIcon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          }
          onClick={() => setIsExpanded(true)}
        >
          创建新小说
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-2xl shadow-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">创建新小说</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCancel}
          aria-label="关闭"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Button>
      </div>

      <Form onSubmit={handleSubmit} spacing="md">
        <FormGroup>
          <Input
            label="小说名称"
            placeholder="请输入小说名称"
            required
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            maxLength={100}
            disabled={loading}
          />
        </FormGroup>

        <FormGroup>
          <Textarea
            label="小说描述"
            placeholder="请输入小说描述（可选）"
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            maxLength={500}
            disabled={loading}
            helperText={`${(formData.description?.length || 0)}/500 字符`}
          />
        </FormGroup>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <Button
            type="submit"
            variant="primary"
            isLoading={loading}
            disabled={loading}
          >
            创建小说
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={loading}
          >
            取消
          </Button>
        </div>
      </Form>
    </div>
  );
}

