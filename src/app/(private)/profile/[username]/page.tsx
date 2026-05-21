'use client';

import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';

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

// Hooks
import {
  useGetUserByUsername,
  useGetUserPosts,
  useGetUserLikedPosts,
} from '@/hooks/useUser';

// Components
import UserFollowingList from './partials/following-list';
import UserFollowersList from './partials/followers-list';
import { Home, PlusSquare, User } from 'lucide-react';

export default function ProfileDetails() {
  const router = useRouter();
  const params = useParams();
  const username = params.username as string;

  // Data
  const { data: userData, isLoading: isUserLoading } =
    useGetUserByUsername(username);

  const { data: postsData, isLoading: isPostsLoading } = useGetUserPosts({
    username,
    page: 1,
    limit: 10,
  });

  const { data: likedPostsData, isLoading: isLikedPostsLoading } =
    useGetUserLikedPosts({
      username,
      page: 1,
      limit: 10,
    });

  if (isUserLoading || isPostsLoading || isLikedPostsLoading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!userData?.data) {
    return <div className="p-10 text-center">User not found</div>;
  }

  const profile = userData.data;
  const stats = userData.data.counts;
  const posts = postsData?.data.posts;
  const likedPosts = likedPostsData?.data.posts;

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto pb-20 bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10">
      {/* Profile Info */}
      <section className="p-4 flex flex-col gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-white border border-border shrink-0">
            {profile.avatarUrl ? (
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
            <div className="font-bold text-lg">{profile.name}</div>
            <p className="text-sm whitespace-pre-wrap leading-relaxed">
              {profile.username}
            </p>
          </div>
        </div>

        <Button variant="default" className="flex-1 font-semibold">
          Follow
        </Button>
        <p className="text-sm whitespace-pre-wrap leading-relaxed">
          {profile.bio}
        </p>

        <div className="flex-1 flex justify-around text-center">
          <div className="flex flex-col items-center">
            <span className="font-bold text-lg">{stats?.post || 0}</span>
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
              <UserFollowersList username={username} />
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
              <UserFollowingList username={username} />
            </DialogContent>
          </Dialog>
          <div className="flex flex-col items-center">
            <span className="font-bold text-lg">{stats?.likes || 0}</span>
            <span className="text-xs text-muted-foreground">Likes</span>
          </div>
        </div>
      </section>

      {/* Tabs for Posts and Liked */}
      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="liked">Liked</TabsTrigger>
        </TabsList>

        <TabsContent value="posts">
          {/* Posts Grid */}
          <section className="grid grid-cols-3 gap-0.5 mt-2">
            {posts?.map((post) => (
              <div
                onClick={() => router.push(`/post/${post.id}`)}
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

        <TabsContent value="liked">
          {/* Liked Posts Grid */}
          <section className="grid grid-cols-3 gap-0.5 mt-2">
            {likedPosts?.map((post) => (
              <div
                onClick={() => router.push(`/post/${post.id}`)}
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
            {(!likedPosts || likedPosts.length === 0) && (
              <div className="col-span-3 py-10 text-center text-muted-foreground">
                No liked posts yet.
              </div>
            )}
          </section>
        </TabsContent>
      </Tabs>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] bg-slate-950/60 backdrop-blur-xl border border-white/10 rounded-2xl h-16 flex justify-around items-center px-4 z-50 shadow-2xl"><button onClick={() => router.push('/timeline')} className="flex flex-col items-center text-zinc-400 hover:text-white transition-all"><Home className="h-4.5 w-4.5" /><span className="text-[9px] font-semibold">Home</span></button><button onClick={() => router.push('/post/add-post')} className="flex flex-col items-center text-zinc-400 hover:text-white transition-all"><PlusSquare className="h-4.5 w-4.5" /><span className="text-[9px] font-semibold">Post</span></button><button onClick={() => router.push('/profile')} className="flex flex-col items-center text-indigo-400 transition-colors bg-white/5 rounded-xl"><User className="h-4.5 w-4.5" /><span className="text-[9px] font-semibold">Profile</span></button></div>
    </main>
  );
}
