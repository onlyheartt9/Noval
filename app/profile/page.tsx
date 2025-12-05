'use client';

import { useSupabase } from '@/components/SupabaseProvider';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import UserMenu from '@/components/auth/UserMenu';

export default function ProfilePage() {
  const { user } = useSupabase();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <nav className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  个人资料
                </h1>
              </div>
              <div className="flex items-center">
                <UserMenu />
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                用户信息
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    邮箱
                  </label>
                  <div className="mt-1 text-lg text-gray-900 dark:text-white">
                    {user?.email}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    用户 ID
                  </label>
                  <div className="mt-1 text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {user?.id}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    创建时间
                  </label>
                  <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {user?.created_at ? new Date(user.created_at).toLocaleString('zh-CN') : '未知'}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    最后登录
                  </label>
                  <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString('zh-CN') : '未知'}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  完整用户数据
                </h3>
                <pre className="text-xs font-mono p-4 bg-gray-100 dark:bg-gray-900 rounded-lg overflow-auto max-h-96">
                  {JSON.stringify(user, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

