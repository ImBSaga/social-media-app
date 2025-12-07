// app/me/layout.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Redux
import { useSelector } from 'react-redux';
import { RootState } from '@/features/store';

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Redux
  const { user } = useSelector((state: RootState) => state.auth);

  // Router
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/signin');
    }
  }, [user]);

  return <>{children}</>;
}
