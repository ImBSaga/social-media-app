'use client';

// Router
import { useRouter } from 'next/navigation';

// Redux
import { logout } from '@/features/auth/auth-slice';
import { useSelector } from 'react-redux';
import { RootState } from '@/features/store';
import { store } from '@/features/store';

// Hooks
import { useGetFeed } from '@/hooks/useFeed';

// Shadcn
import { Button } from '@/components/ui/atoms/button';

// Components
import { FeedCard } from './partials/feed-card';
import { FeedSkeleton } from './partials/feed-skeleton';

export default function Timeline() {
  // Redux
  const { user } = useSelector((state: RootState) => state.auth);

  // Router
  const router = useRouter();

  // Feed Hook
  const { data, isLoading, isError, error } = useGetFeed({
    page: 1,
    limit: 10,
  });

  // Redirect after logout
  const handleLogout = () => {
    store.dispatch(logout());
    router.push('/signin');
  };

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto pb-24">
      <div className="flex justify-between items-center px-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">Timeline</h1>
          <p className="text-sm text-muted-foreground">Welcome, {user?.name}</p>
        </div>
        <Button variant="ghost" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      {/* Feed */}
      <section className="flex flex-col gap-6 px-4">
        {/* Loading State */}
        {isLoading && (
          <>
            <FeedSkeleton />
            <FeedSkeleton />
            <FeedSkeleton />
          </>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-8">
            <p className="text-destructive font-medium">Failed to load feed</p>
            <p className="text-sm text-muted-foreground mt-2">
              {error instanceof Error ? error.message : 'Something went wrong'}
            </p>
          </div>
        )}

        {/* Feed Items */}
        {!isLoading && !isError && data?.data?.items && (
          <>
            {data.data.items.length > 0 ? (
              data.data.items.map((item) => (
                <FeedCard key={item.id} item={item} />
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  No posts yet. Start following people to see their posts!
                </p>
              </div>
            )}
          </>
        )}
      </section>

      {/* Navigation */}
      <div className="fixed bottom-14 left-0 right-0 bg-amber-100 border-t border-border flex justify-around items-center h-16 max-w-md mx-auto z-10">
        <Button onClick={() => router.push('/timeline')}>Home</Button>
        <Button onClick={() => router.push('/post/add-post')}>Post</Button>
        <Button onClick={() => router.push('/profile')}>Profile</Button>
      </div>
    </main>
  );
}
