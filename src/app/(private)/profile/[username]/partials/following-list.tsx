import { useRouter } from 'next/navigation';

// Hooks
import { useGetUserFollowing } from '@/hooks/useUser';
import { useFollow } from '@/hooks/useFollow';

// Components
import { Button } from '@/components/ui/atoms/button';

type Props = {
  username: string;
};

export default function UserFollowingList({ username }: Props) {
  const router = useRouter();
  const { data, isLoading } = useGetUserFollowing({
    username,
    page: 1,
    limit: 10,
  });
  const following = data?.data.users || [];
  const { toggleFollow, isLoading: isFollowLoading } = useFollow();

  if (isLoading) return <div className="p-4 text-center">Loading...</div>;
  if (following.length === 0)
    return <div className="p-4 text-center">No following yet.</div>;

  return (
    <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
      {following.map((user) => (
        <div key={user.id} className="flex items-center gap-3">
          <div
            onClick={() => router.push(`/profile/${user.username}`)}
            className="flex flex-1 items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-muted shrink-0 border border-border">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-slate-200 flex items-center justify-center text-xs text-muted-foreground">
                  ?
                </div>
              )}
            </div>
            <div className="text-sm">
              <p className="font-semibold">{user.username}</p>
              <p className="text-muted-foreground">{user.name}</p>
            </div>
          </div>

          <Button
            onClick={() => toggleFollow(user.username, user.isFollowedByMe)}
            disabled={isFollowLoading}
            // variant={user.isFollowedByMe ? 'secondary' : 'default'}
            variant={'default'}
            className="min-w-[100px] transition-all"
          >
            {user.isFollowedByMe ? 'Following' : 'Follow'}
          </Button>
        </div>
      ))}
    </div>
  );
}
