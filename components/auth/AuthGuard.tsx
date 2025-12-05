'use client';

import { useSupabase } from '@/components/SupabaseProvider';

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requireAuth?: boolean;
}

/**
 * AuthGuard 组件 - 用于有条件地显示内容
 * @param children - 需要认证才能看到的内容
 * @param fallback - 未认证时显示的内容
 * @param requireAuth - 是否需要认证（默认为 true）
 */
export default function AuthGuard({ 
  children, 
  fallback = null,
  requireAuth = true
}: AuthGuardProps) {
  const { user, loading } = useSupabase();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (requireAuth) {
    return user ? <>{children}</> : <>{fallback}</>;
  } else {
    return !user ? <>{children}</> : <>{fallback}</>;
  }
}

