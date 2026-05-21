'use client';

// React
import { useState } from 'react';

// Router
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';

// Redux
import { useSelector } from 'react-redux';
import { RootState } from '@/features/store';

// Hooks
import { useGetPost, useDeletePost } from '@/hooks/usePost';

// Utils
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/atoms/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/molecules/dialog';
import { Loader2, ArrowLeft, Trash2, Heart, MessageCircle } from 'lucide-react';

export default function PostDetails() {
  // Router
  const params = useParams();
  const router = useRouter();
  const postId = Number(params.id);

  // Redux
  const { user } = useSelector((state: RootState) => state.auth);

  // State
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Hooks
  const { data, isLoading, isError } = useGetPost(postId);
  const { onSubmit: deletePost, isPending: isDeleting } = useDeletePost();

  const handleDeletePost = () => {
    setIsDialogOpen(true);
  };

  const confirmDelete = () => {
    deletePost(postId);
    setIsDialogOpen(false);
  };

  if (isLoading) {
    return (
      <main className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
          <p className="text-zinc-400 text-sm animate-pulse">Loading post details...</p>
        </div>
      </main>
    );
  }

  if (isError || !data?.data) {
    return (
      <main className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
        <div className="text-center space-y-4 max-w-[300px] border border-white/5 bg-zinc-950/40 backdrop-blur-md p-6 rounded-2xl">
          <p className="text-red-400 font-semibold text-sm">Failed to load post</p>
          <p className="text-xs text-zinc-400">This post might have been deleted or the network connection was interrupted.</p>
          <Button onClick={() => router.back()} className="w-full rounded-xl mt-2 bg-indigo-600 hover:bg-indigo-500">
            Go Back
          </Button>
        </div>
      </main>
    );
  }

  const post = data.data;
  const isAuthor = user?.id === post.author.id;

  return (
    <main className="relative min-h-screen bg-black text-white pb-24">
      {/* Background Glowing Ambient Orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black pointer-events-none">
        <div className="absolute top-[10%] left-[-15%] h-[400px] w-[400px] rounded-full bg-indigo-900/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] right-[-15%] h-[400px] w-[400px] rounded-full bg-pink-900/10 blur-[120px] animate-pulse-slow-delayed" />
      </div>

      {/* Floating Back Button */}
      <button 
        onClick={() => router.back()} 
        className="fixed top-6 left-6 z-50 h-10 w-10 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/20 transition-all active:scale-90"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      {/* Main Container */}
      <div className="w-[90vw] max-w-[450px] mx-auto pt-20 flex flex-col gap-6">
        {/* Post Image Card */}
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/5 bg-zinc-950/40 backdrop-blur-md shadow-2xl">
          <Image
            src={post.imageUrl}
            alt={post.caption || 'Post image'}
            sizes="(max-width: 768px) 100vw, 50vw"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Post Information Card */}
        <div className="border border-white/5 bg-zinc-950/40 backdrop-blur-md rounded-2xl p-5 shadow-2xl flex flex-col gap-4">
          {/* Author Header Row */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="relative h-10 w-10 rounded-full overflow-hidden p-[1px] bg-gradient-to-br from-indigo-500 to-pink-500 shrink-0">
                <div className="relative h-full w-full rounded-full overflow-hidden bg-zinc-900">
                  {post.author.avatarUrl ? (
                    <Image
                      src={post.author.avatarUrl}
                      alt={post.author.username}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-white font-bold text-sm">
                      {post.author.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm text-white truncate hover:underline hover:cursor-pointer" onClick={() => router.push(`/profile/${post.author.username}`)}>
                  @{post.author.username}
                </span>
                <span className="text-[10px] text-zinc-400">
                  {formatDistanceToNow(new Date(post.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            {isAuthor && (
              <Button
                onClick={handleDeletePost}
                variant="destructive"
                disabled={isDeleting}
                className="h-8 px-3 rounded-xl text-xs gap-1.5 transition-all bg-red-950/40 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white"
              >
                {isDeleting ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" />
                )}
                Delete
              </Button>
            )}
          </div>

          {/* Caption text */}
          {post.caption && (
            <div className="text-sm text-zinc-200 leading-relaxed py-1">
              <span className="font-bold text-white mr-1.5 hover:underline cursor-pointer" onClick={() => router.push(`/profile/${post.author.username}`)}>
                @{post.author.username}
              </span>
              {post.caption}
            </div>
          )}

          {/* Post Engagement Stats */}
          <div className="flex items-center gap-4 pt-3 border-t border-white/5 text-zinc-400">
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-red-400 transition-colors">
              <Heart className={`h-4.5 w-4.5 transition-all ${post.likedByMe ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="text-xs font-semibold">{post.likeCount}</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-indigo-400 transition-colors">
              <MessageCircle className="h-4.5 w-4.5" />
              <span className="text-xs font-semibold">{post.commentCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="border border-white/10 bg-zinc-950/95 backdrop-blur-2xl text-white rounded-2xl max-w-[90vw] sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-white">Delete Post</DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Are you sure you want to delete this post? This action is permanent and cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0 mt-4 justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsDialogOpen(false)}
              disabled={isDeleting}
              className="rounded-xl border border-white/5 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDelete}
              disabled={isDeleting}
              className="rounded-xl bg-red-600 hover:bg-red-500"
            >
              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}

