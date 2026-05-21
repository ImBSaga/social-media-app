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

// Icons
import { Loader2, Home, PlusSquare, User } from 'lucide-react';

// Hooks
import { useGetMe, useGetMePosts, useGetMeSavedPosts } from '@/hooks/useMe';

// Components
import FollowingList from './partials/following-list';
import FollowersList from './partials/followers-list';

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
    return (
      <main className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
        <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
        <p className="text-xs text-zinc-400 mt-3 animate-pulse">Loading Space Profile...</p>
      </main>
    );
  }

  const profile = meData?.data.profile;
  const stats = meData?.data.stats;
  const posts = postsData?.data.items;
  const savedPosts = savedPostsData?.data.posts;

  return (
    <main className="relative min-h-screen bg-black text-white pb-32">
      {/* Background Glowing Ambient Orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] h-[350px] w-[350px] rounded-full bg-indigo-900/15 blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] left-[-10%] h-[350px] w-[350px] rounded-full bg-pink-900/10 blur-[100px] animate-pulse-slow-delayed" />
      </div>

      <div className="w-[90vw] max-w-[400px] mx-auto pt-6 flex flex-col gap-6">
        {/* Profile Card Container */}
        <div className="border border-white/5 bg-zinc-950/40 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl pb-6">
          {/* Banner Accent */}
          <div className="relative h-28 w-full bg-gradient-to-r from-indigo-950 via-purple-900 to-pink-950 overflow-hidden border-b border-white/5">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:1rem_1rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
          </div>

          {/* Profile Details Area */}
          <div className="px-5 pb-4">
            <div className="flex justify-between items-end -mt-8 mb-4">
              {/* Avatar Frame with Negative Margin */}
              <div className="relative h-18 w-18 rounded-full p-[2px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shrink-0 shadow-lg shadow-black/80">
                <div className="w-full h-full rounded-full overflow-hidden bg-zinc-950 relative">
                  {profile?.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.username}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-white font-bold text-lg">
                      {profile?.username?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>

              {/* Edit button */}
              <Button
                onClick={() => router.push('/profile/edit')}
                className="h-8 rounded-xl px-4 border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-all text-xs font-semibold"
              >
                Edit Profile
              </Button>
            </div>

            {/* Bio & Details */}
            <div className="space-y-1">
              <h2 className="font-bold text-base text-white tracking-tight">{profile?.name}</h2>
              <p className="text-xs text-indigo-400">@{profile?.username}</p>
              {profile?.bio && (
                <p className="text-xs text-zinc-300 leading-relaxed mt-2 whitespace-pre-wrap">
                  {profile.bio}
                </p>
              )}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mx-5 p-3.5 rounded-xl border border-white/5 bg-zinc-950/30 backdrop-blur-md flex justify-around text-center shadow-lg">
            <div className="flex flex-col items-center">
              <span className="font-bold text-sm text-white">{stats?.posts || 0}</span>
              <span className="text-[9px] text-zinc-400 uppercase tracking-wider font-bold">Posts</span>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <div className="flex flex-col items-center cursor-pointer hover:text-indigo-400 transition-colors">
                  <span className="font-bold text-sm text-white">{stats?.followers || 0}</span>
                  <span className="text-[9px] text-zinc-400 uppercase tracking-wider font-bold">Followers</span>
                </div>
              </DialogTrigger>
              <DialogContent className="border border-white/10 bg-zinc-950/95 backdrop-blur-2xl text-white rounded-2xl max-w-[90vw] sm:max-w-[400px]">
                <DialogHeader>
                  <DialogTitle className="text-sm font-bold text-white">Followers</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>
                <FollowersList />
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <div className="flex flex-col items-center cursor-pointer hover:text-indigo-400 transition-colors">
                  <span className="font-bold text-sm text-white">{stats?.following || 0}</span>
                  <span className="text-[9px] text-zinc-400 uppercase tracking-wider font-bold">Following</span>
                </div>
              </DialogTrigger>
              <DialogContent className="border border-white/10 bg-zinc-950/95 backdrop-blur-2xl text-white rounded-2xl max-w-[90vw] sm:max-w-[400px]">
                <DialogHeader>
                  <DialogTitle className="text-sm font-bold text-white">Following</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>
                <FollowingList />
              </DialogContent>
            </Dialog>

            <div className="flex flex-col items-center">
              <span className="font-bold text-sm text-white">{stats?.likes || 0}</span>
              <span className="text-[9px] text-zinc-400 uppercase tracking-wider font-bold">Likes</span>
            </div>
          </div>
        </div>

        {/* Tabs for Posts and Saved Posts */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full grid grid-cols-2 bg-zinc-900/80 border border-white/10 rounded-xl h-10 p-1">
            <TabsTrigger value="posts" className="rounded-lg text-sm font-semibold transition-colors data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=inactive]:text-gray-400 hover:bg-indigo-600/30">Posts</TabsTrigger>
            <TabsTrigger value="saved" className="rounded-lg text-sm font-semibold transition-colors data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=inactive]:text-gray-400 hover:bg-indigo-600/30">Saved</TabsTrigger>
          </TabsList>

          <TabsContent value="posts">
            {/* Posts Grid */}
            <section className="grid grid-cols-3 gap-1.5 mt-4">
              {posts?.map((post) => (
                <div
                  onClick={() => router.push(`/post/${post.id}`)}
                  key={post.id}
                  className="aspect-square bg-zinc-900 border border-white/5 relative group cursor-pointer overflow-hidden rounded-xl"
                >
                  {post.imageUrl ? (
                    <img
                      src={post.imageUrl}
                      alt={post.caption}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-600 text-xs">
                      No Image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-[10px] font-semibold tracking-wider bg-black/50 backdrop-blur-md px-2 py-1.5 rounded-lg border border-white/10 scale-90 group-hover:scale-100 transition-all duration-300">View</span>
                  </div>
                </div>
              ))}
              {(!posts || posts.length === 0) && (
                <div className="col-span-3 py-12 text-center border border-dashed border-white/5 bg-zinc-950/10 rounded-2xl p-6">
                  <p className="text-zinc-500 text-xs">No posts yet.</p>
                </div>
              )}
            </section>
          </TabsContent>

          <TabsContent value="saved">
            {/* Saved Posts Grid */}
            <section className="grid grid-cols-3 gap-1.5 mt-4">
              {savedPosts?.map((post) => (
                <div
                  onClick={() => router.push(`/post/${post.id}`)}
                  key={post.id}
                  className="aspect-square bg-zinc-900 border border-white/5 relative group cursor-pointer overflow-hidden rounded-xl"
                >
                  {post.imageUrl ? (
                    <img
                      src={post.imageUrl}
                      alt={post.caption}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-600 text-xs">
                      No Image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-[10px] font-semibold tracking-wider bg-black/50 backdrop-blur-md px-2 py-1.5 rounded-lg border border-white/10 scale-90 group-hover:scale-100 transition-all duration-300">View</span>
                  </div>
                </div>
              ))}
              {(!savedPosts || savedPosts.length === 0) && (
                <div className="col-span-3 py-12 text-center border border-dashed border-white/5 bg-zinc-950/10 rounded-2xl p-6">
                  <p className="text-zinc-500 text-xs">No saved posts yet.</p>
                </div>
              )}
            </section>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Bottom Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] bg-slate-950/60 backdrop-blur-xl border border-white/10 rounded-2xl h-16 flex justify-around items-center px-4 z-50 shadow-2xl">
        <button 
          onClick={() => router.push('/timeline')} 
          className="flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-white transition-all py-2 px-4 rounded-xl hover:bg-white/5 active:scale-95"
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
          className="flex flex-col items-center justify-center gap-1 text-indigo-400 transition-colors py-2 px-4 rounded-xl bg-white/5"
        >
          <User className="h-4.5 w-4.5" />
          <span className="text-[9px] font-semibold tracking-wide">Profile</span>
        </button>
      </div>
    </main>
  );
}

