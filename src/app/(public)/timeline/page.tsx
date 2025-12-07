'use client';

// Router
import { useRouter } from 'next/navigation';

// Redux
import { logout } from '@/features/auth/auth-slice';
import { useSelector } from 'react-redux';
import { RootState } from '@/features/store';
import { store } from '@/features/store';

// Shadcn
import { Button } from '@/components/ui/atoms/button';

export default function Timeline() {
  // Redux
  const { user } = useSelector((state: RootState) => state.auth);

  // Router
  const router = useRouter();

  // Redirect after logout
  const handleLogout = () => {
    store.dispatch(logout());
    router.push('/signin');
  };

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto">
      <div>Timeline {user?.name}</div>
      <Button onClick={handleLogout}>Logout</Button>

      {/* Navigation */}
      <div className="fixed bottom-14 left-0 right-0 bg-amber-100 border-t border-border flex justify-around items-center h-16 max-w-md mx-auto z-10">
        <Button onClick={() => router.push('/timeline')}>Home</Button>
        <Button onClick={() => router.push('/post/add-post')}>Post</Button>
        <Button onClick={() => router.push('/profile')}>Profile</Button>
      </div>
    </main>
  );
}
