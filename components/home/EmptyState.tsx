'use client';

import { Button } from '@/components/ui';

interface EmptyStateProps {
  onCreateClick?: () => void;
}

export default function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-6">
        <svg
          className="w-24 h-24 text-muted-foreground/50 mx-auto"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-2">
        还没有创建小说
      </h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        点击上方按钮创建您的第一部小说，开始您的创作之旅吧！
      </p>
      {onCreateClick && (
        <Button variant="primary" size="lg" onClick={onCreateClick}>
          创建第一本小说
        </Button>
      )}
    </div>
  );
}

