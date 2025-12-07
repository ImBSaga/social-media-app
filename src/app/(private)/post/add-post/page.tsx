'use client';

// Shadcn
import { Button } from '@/components/ui/atoms/button';

// Router
import { useRouter } from 'next/navigation';

export default function AddPost() {
  // Router
  const router = useRouter();

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto">
      <div>Add Post</div>

      {/* Navigation */}
      <div className="fixed bottom-14 left-0 right-0 bg-amber-100 border-t border-border flex justify-around items-center h-16 max-w-md mx-auto z-10">
        <Button onClick={() => router.push('/timeline')}>Home</Button>
        <Button onClick={() => router.push('/post/add-post')}>Post</Button>
        <Button onClick={() => router.push('/profile')}>Profile</Button>
      </div>
    </main>
  );
}
