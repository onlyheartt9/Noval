'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import UserMenu from '@/components/auth/UserMenu';
import { useSupabase } from '@/components/SupabaseProvider';

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useSupabase();

  // 导航链接
  const navLinks = [
    { href: '/home', label: '首页', authRequired: true },
    { href: '/profile', label: '个人资料', authRequired: true },
    { href: '/settings', label: '设置', authRequired: true },
  ];

  // 如果在认证页面，不显示导航栏
  if (pathname?.startsWith('/auth')) {
    return null;
  }

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center">
              <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                Noval
              </span>
            </Link>

            {user && (
              <div className="hidden md:flex space-x-4">
                {navLinks
                  .filter(link => !link.authRequired || user)
                  .map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        pathname === link.href
                          ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
              </div>
            )}
          </div>

          <div className="flex items-center">
            <UserMenu />
          </div>
        </div>
      </div>

      {/* 移动端导航 */}
      {user && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks
              .filter(link => !link.authRequired || user)
              .map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
          </div>
        </div>
      )}
    </nav>
  );
}

