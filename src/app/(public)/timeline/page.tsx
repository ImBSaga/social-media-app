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

// Icons
import { Home, PlusSquare, User, LogOut } from 'lucide-react';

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
    <main className="relative min-h-screen bg-black text-white pb-32">
      {/* Background Glowing Ambient Orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] h-[300px] w-[300px] rounded-full bg-indigo-900/15 blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[-10%] h-[300px] w-[300px] rounded-full bg-pink-900/10 blur-[100px] animate-pulse-slow-delayed" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/60 backdrop-blur-md border-b border-white/5 py-4 px-6 flex justify-between items-center max-w-[400px] mx-auto w-[90vw] rounded-2xl mt-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-xs font-bold text-white tracking-wider">S</span>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white">Space</h1>
            <p className="text-[10px] text-zinc-400">Welcome, {user?.name}</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleLogout} 
          className="text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl gap-1.5 transition-all text-xs h-8 px-2.5"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </Button>
      </header>

      {/* Feed Container */}
      <div className="w-[90vw] max-w-[400px] mx-auto pt-6 flex flex-col gap-6">
        <section className="flex flex-col gap-6">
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
            <div className="text-center py-12 border border-white/5 bg-zinc-950/20 backdrop-blur-md rounded-2xl p-6">
              <p className="text-red-400 font-semibold text-sm">Failed to load feed</p>
              <p className="text-xs text-zinc-400 mt-1">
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
                <div className="text-center py-12 border border-white/5 bg-zinc-950/20 backdrop-blur-md rounded-2xl p-6">
                  <p className="text-zinc-400 text-sm">
                    No posts yet. Start following people to see their posts!
                  </p>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Floating Bottom Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] bg-slate-950/60 backdrop-blur-xl border border-white/10 rounded-2xl h-16 flex justify-around items-center px-4 z-50 shadow-2xl">
        <button 
          onClick={() => router.push('/timeline')} 
          className="flex flex-col items-center justify-center gap-1 text-indigo-400 transition-colors py-2 px-4 rounded-xl bg-white/5"
        >
          <Home className="h-4.5 w-4.5" />
          <span className="text-[9px] font-semibold tracking-wide">Home</span>
        </button>
        <button 
          onClick={() => router.push('/post/add-post')} 
          className="flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-white transition-all py-2 px-4 rounded-xl hover:bg-white/5 active:scale-95"
        >
          <PlusSquare className="h-4.5 w-4.5" />
          <span className="text-[9px] font-semibold tracking-wide">Post</span>
        </button>
        <button 
          onClick={() => router.push('/profile')} 
          className="flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-white transition-all py-2 px-4 rounded-xl hover:bg-white/5 active:scale-95"
        >
          <User className="h-4.5 w-4.5" />
          <span className="text-[9px] font-semibold tracking-wide">Profile</span>
        </button>
      </div>
    </main>
  );
}

