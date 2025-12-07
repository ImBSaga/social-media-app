'use client';

import Image from 'next/image';

// Shadcn
import { Button } from '@/components/ui/atoms/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/organisms/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/molecules/dialog';

// Router
import { useRouter } from 'next/navigation';

// Hooks
import {
  useGetMe,
  useGetMePosts,
  useGetMeSavedPosts,
  useGetMeFollowers,
  useGetMeFollowing,
} from '@/hooks/useMe';

const FollowersList = () => {
  const { data, isLoading } = useGetMeFollowers({ page: 1, limit: 10 });
  const followers = data?.data.users || [];

  if (isLoading) return <div className="p-4 text-center">Loading...</div>;
  if (followers.length === 0)
    return <div className="p-4 text-center">No followers yet.</div>;

  return (
    <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
      {followers.map((user) => (
        <div key={user.id} className="flex items-center gap-3">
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
      ))}
    </div>
  );
};

const FollowingList = () => {
  const { data, isLoading } = useGetMeFollowing({ page: 1, limit: 10 });
  const following = data?.data.users || [];

  if (isLoading) return <div className="p-4 text-center">Loading...</div>;
  if (following.length === 0)
    return <div className="p-4 text-center">No following yet.</div>;

  return (
    <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
      {following.map((user) => (
        <div key={user.id} className="flex items-center gap-3">
          <div
            onClick={() => console.log(user)}
            className="flex flex-1 items-center gap-3"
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

          <Button>Close</Button>
        </div>
      ))}
    </div>
  );
};

export default function Profile() {
  // Router
  const router = useRouter();

  // Data
  const { data: meData, isLoading: isMeLoading } = useGetMe();
  const { data: postsData, isLoading: isPostsLoading } = useGetMePosts({
    page: 1,
    limit: 10,
  });
  const { data: savedPostsData, isLoading: isSavedPostsLoading } =
    useGetMeSavedPosts({
      page: 1,
      limit: 10,
    });

  if (isMeLoading || isPostsLoading || isSavedPostsLoading) {
    return <div>Loading...</div>;
  }

  const profile = meData?.data.profile;
  const stats = meData?.data.stats;
  const posts = postsData?.data.items;
  const savedPosts = savedPostsData?.data.posts;

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto">
      {/* Profile Info */}
      <section className="p-4 flex flex-col gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-white border border-border shrink-0">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.username}
                className="w-full h-full object-cover"
              />
            ) : (
              <Image
                src="/icons/icon-avatar.svg"
                alt={'Avatar'}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="space-y-1">
            <div className="font-bold text-lg">{profile?.name}</div>
            <p className="text-sm whitespace-pre-wrap leading-relaxed">
              {profile?.username}
            </p>
          </div>
        </div>

        <Button
          onClick={() => router.push('/profile/edit')}
          variant="default"
          className="flex-1 font-semibold"
        >
          Edit Profile
        </Button>

        <p className="text-sm whitespace-pre-wrap leading-relaxed">
          {profile?.bio}
        </p>

        <div className="flex-1 flex justify-around text-center">
          <div className="flex flex-col items-center">
            <span className="font-bold text-lg">{stats?.posts || 0}</span>
            <span className="text-xs text-muted-foreground">Posts</span>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <div className="flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity">
                <span className="font-bold text-lg">
                  {stats?.followers || 0}
                </span>
                <span className="text-xs text-muted-foreground">Followers</span>
              </div>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Followers</DialogTitle>
              </DialogHeader>
              <DialogDescription></DialogDescription>
              <FollowersList />
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <div className="flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity">
                <span className="font-bold text-lg">
                  {stats?.following || 0}
                </span>
                <span className="text-xs text-muted-foreground">Following</span>
              </div>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Following</DialogTitle>
              </DialogHeader>
              <DialogDescription></DialogDescription>
              <FollowingList />
            </DialogContent>
          </Dialog>
          <div className="flex flex-col items-center">
            <span className="font-bold text-lg">{stats?.likes || 0}</span>
            <span className="text-xs text-muted-foreground">Likes</span>
          </div>
        </div>
      </section>

      {/* Tabs for Posts and Saved Posts */}
      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="saved">Saved</TabsTrigger>
        </TabsList>

        <TabsContent value="posts">
          {/* Posts Grid */}
          <section className="grid grid-cols-3 gap-0.5 mt-2">
            {posts?.map((post) => (
              <div
                key={post.id}
                className="aspect-square bg-muted relative group cursor-pointer overflow-hidden"
              >
                {post.imageUrl ? (
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
                    No Image
                  </div>
                )}
              </div>
            ))}
            {(!posts || posts.length === 0) && (
              <div className="col-span-3 py-10 text-center text-muted-foreground">
                No posts yet.
              </div>
            )}
          </section>
        </TabsContent>

        <TabsContent value="saved">
          {/* Saved Posts Grid */}
          <section className="grid grid-cols-3 gap-0.5 mt-2">
            {savedPosts?.map((post) => (
              <div
                key={post.id}
                className="aspect-square bg-muted relative group cursor-pointer overflow-hidden"
              >
                {post.imageUrl ? (
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
                    No Image
                  </div>
                )}
              </div>
            ))}
            {(!savedPosts || savedPosts.length === 0) && (
              <div className="col-span-3 py-10 text-center text-muted-foreground">
                No saved posts yet.
              </div>
            )}
          </section>
        </TabsContent>
      </Tabs>

      {/* Navigation */}
      <div className="fixed bottom-14 left-0 right-0 bg-amber-100 border-t border-border flex justify-around items-center h-16 max-w-md mx-auto z-10">
        <Button onClick={() => router.push('/timeline')}>Home</Button>
        <Button onClick={() => router.push('/post/add-post')}>Post</Button>
        <Button onClick={() => router.push('/profile')}>Profile</Button>
      </div>
    </main>
  );
}
