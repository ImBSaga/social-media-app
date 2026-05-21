import { useRouter } from 'next/navigation';

// Hooks
import { useGetMeFollowing } from '@/hooks/useMe';
import { useFollow } from '@/hooks/useFollow';

// Components
import { Button } from '@/components/ui/atoms/button';

export default function FollowingList() {
  const router = useRouter();
  const { data, isLoading } = useGetMeFollowing({ page: 1, limit: 10 });
  const { toggleFollow, isLoading: isFollowLoading } = useFollow();
  const following = data?.data.users || [];

  if (isLoading) return <div className="p-4 text-center text-xs text-zinc-400 animate-pulse">Loading following...</div>;
  if (following.length === 0)
    return <div className="p-4 text-center text-xs text-zinc-500">No following yet.</div>;

  return (
    <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto pr-1">
      {following.map((user) => (
        <div key={user.id} className="flex items-center gap-3">
          <div
            onClick={() => router.push(`/profile/${user.username}`)}
            className="flex flex-1 items-center gap-3 cursor-pointer group min-w-0"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 p-[1px] bg-gradient-to-br from-indigo-500 to-pink-500">
              <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 relative">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-850 flex items-center justify-center text-xs text-zinc-300 font-bold">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
            </div>
            <div className="text-sm min-w-0">
              <p className="font-semibold text-white truncate group-hover:underline">@{user.username}</p>
              <p className="text-[11px] text-zinc-400 truncate">{user.name}</p>
            </div>
          </div>

          <Button
            onClick={() => toggleFollow(user.username, user.isFollowedByMe)}
            disabled={isFollowLoading}
            className={`min-w-[90px] h-8 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
              user.isFollowedByMe 
                ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white border border-white/5' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            {user.isFollowedByMe ? 'Following' : 'Follow'}
          </Button>
        </div>
      ))}
    </div>
  );
}

