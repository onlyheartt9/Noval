'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useSupabase } from '@/components/SupabaseProvider';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { getNovalList, deleteNoval } from '@/server/noval';
import { NovalType } from '@/types';
import { Button } from '@/components/ui';
import NovalList from '@/components/home/NovalList';
import EmptyState from '@/components/home/EmptyState';

export default function Home() {
  const router = useRouter();
  const { user, loading: authLoading } = useSupabase();
  const [novals, setNovals] = useState<NovalType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 加载小说列表
  const loadNovals = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);
      const { data } = await getNovalList();
      setNovals(data);
    } catch (err: any) {
      setError(err.message || '加载小说列表失败');
      console.error('加载小说列表错误:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user) {
      loadNovals();
    }
  }, [user, authLoading]);

  // 删除小说
  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这本小说吗？此操作不可恢复。')) {
      return;
    }

    try {
      await deleteNoval(id);
      setNovals(novals.filter((n) => n.id !== id));
      setError(null);
    } catch (err: any) {
      setError(err.message || '删除失败，请重试');
      console.error('删除小说错误:', err);
    }
  };

  // 编辑小说（跳转到编辑页或显示编辑表单）
  const handleEdit = (noval: NovalType) => {
    // TODO: 实现编辑功能
    console.log('编辑小说:', noval);
    // router.push(`/noval/${noval.id}/edit`);
  };

  // 查看小说（跳转到详情页）
  const handleView = (noval: NovalType) => {
    // TODO: 实现查看功能
    console.log('查看小说:', noval);
    // router.push(`/noval/${noval.id}`);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              我的小说
            </h1>
            <p className="text-lg text-muted-foreground">
              管理您的小说创作项目
            </p>
          </div>

          {/* 错误提示 */}
          {error && (
            <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg">
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5"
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
                <button
                  onClick={() => setError(null)}
                  className="ml-auto"
                  aria-label="关闭"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* 创建小说按钮 */}
          <div className="flex justify-center mb-8">
            <Link href="/noval/create">
              <Button
                variant="primary"
                size="lg"
                leftIcon={
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                }
              >
                创建新小说
              </Button>
            </Link>
          </div>

          {/* 小说列表 */}
          {loading ? (
            <NovalList loading={true} />
          ) : novals.length > 0 ? (
            <NovalList
              novals={novals}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onView={handleView}
            />
          ) : (
            <EmptyState onCreateClick={() => router.push('/noval/create')} />
          )}

          {/* 统计信息 */}
          {!loading && novals.length > 0 && (
            <div className="mt-8 text-center text-sm text-muted-foreground">
              共 {novals.length} 本小说
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
