'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { NovalType } from '@/types';

interface NovalCardProps {
  noval: NovalType;
  onDelete?: (id: number) => void;
  onEdit?: (noval: NovalType) => void;
  onView?: (noval: NovalType) => void;
}

export default function NovalCard({ noval, onDelete, onEdit, onView }: NovalCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }

    setIsDeleting(true);
    try {
      await onDelete?.(noval.id as number);
    } finally {
      setIsDeleting(false);
      setShowConfirm(false);
    }
  };

  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return '未知时间';
    try {
      const d = typeof date === 'string' ? new Date(date) : date;
      if (isNaN(d.getTime())) return '未知时间';
      return d.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return '未知时间';
    }
  };

  return (
    <div className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 p-6 flex flex-col h-full">
      {/* 标题 */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
          {noval.name || '未命名小说'}
        </h3>
        <p className="text-sm text-muted-foreground">
          创建于 {noval.created_at ? formatDate(noval.created_at) : '未知时间'}
        </p>
      </div>

      {/* 描述 */}
      {noval.description && (
        <div className="mb-4 flex-1">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {noval.description}
          </p>
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
        {onView && (
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => onView(noval)}
          >
            查看
          </Button>
        )}
        {onEdit && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(noval)}
          >
            编辑
          </Button>
        )}
        {onDelete && (
          <Button
            variant={showConfirm ? 'danger' : 'ghost'}
            size="sm"
            onClick={handleDelete}
            isLoading={isDeleting}
            disabled={isDeleting}
          >
            {showConfirm ? '确认删除' : '删除'}
          </Button>
        )}
      </div>
    </div>
  );
}

