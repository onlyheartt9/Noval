'use client';

import { NovalType } from '@/types';
import NovalCard from './NovalCard';

interface NovalListProps {
  novals?: NovalType[];
  loading?: boolean;
  onDelete?: (id: number) => void;
  onEdit?: (noval: NovalType) => void;
  onView?: (noval: NovalType) => void;
}

export default function NovalList({
  novals = [],
  loading = false,
  onDelete,
  onEdit,
  onView,
}: NovalListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-card/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-xl shadow-lg p-6 animate-pulse"
          >
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (novals.length === 0) {
    return null; // 空状态由父组件处理
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {novals.map((noval) => (
        <NovalCard
          key={noval.id}
          noval={noval}
          onDelete={onDelete}
          onEdit={onEdit}
          onView={onView}
        />
      ))}
    </div>
  );
}

