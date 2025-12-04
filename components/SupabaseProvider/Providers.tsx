'use client';

import {SupabaseProvider, useSupabase} from './index';

export default function Providers({children}: {children: React.ReactNode}) {
  return (
    <SupabaseProvider>
      {children}
    </SupabaseProvider>
  );
}