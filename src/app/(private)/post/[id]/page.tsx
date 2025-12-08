'use client';

// React
import { useState } from 'react';

// Router
import { useParams } from 'next/navigation';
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
import { Loader2 } from 'lucide-react';

export default function PostDetails() {
  // Router
  const params = useParams();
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
      <main className="flex flex-col justify-center items-center min-h-screen w-[80vw] max-w-[600px] gap-5 overflow-auto mx-auto">
        <div className="animate-pulse text-gray-500">Loading post...</div>
      </main>
    );
  }

  if (isError || !data?.data) {
    return (
      <main className="flex flex-col justify-center items-center min-h-screen w-[80vw] max-w-[600px] gap-5 overflow-auto mx-auto">
        <div className="text-red-500">Failed to load post</div>
      </main>
    );
  }

  const post = data.data;
  const isAuthor = user?.id === post.author.id;

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[600px] gap-5 overflow-auto mx-auto py-8">
      {/* Post Image */}
      <div className="relative w-full aspect-square">
        <Image
          src={post.imageUrl}
          alt={post.caption || 'Post image'}
          sizes="(max-width: 768px) 100vw, 50vw"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="bg-gray-950 text-white rounded-lg shadow-lg overflow-hidden">
        {/* Post Info */}
        <div className="p-4">
          {/* Author Info Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 flex-1">
              {/* Author Avatar (in middle) */}
              <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                {post.author.avatarUrl ? (
                  <Image
                    src={post.author.avatarUrl}
                    alt={post.author.username}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold text-sm">
                    {post.author.username.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-semibold ">{post.author.username}</span>
                <span className="text-sm ">
                  {formatDistanceToNow(new Date(post.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>
            </div>

            {/* Action Button - Only show if user is the author */}
            {isAuthor && (
              <Button
                onClick={handleDeletePost}
                variant="destructive"
                disabled={isDeleting}
              >
                {isDeleting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Delete
              </Button>
            )}
          </div>

          {/* Caption */}
          <span className="font-semibold mr-2">{post.author.username}</span>
          <span>{post.caption}</span>

          {/* Post Stats */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-700">
            <div className="flex items-center gap-2">
              <svg
                className={`w-6 h-6 ${post.likedByMe ? 'fill-red-500 text-red-500' : 'text-gray-700'}`}
                fill={post.likedByMe ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                {post.likeCount}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                {post.commentCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="text-white">
          <DialogHeader>
            <DialogTitle>Delete Post</DialogTitle>
            <DialogDescription className="text-gray-400">
              Are you sure you want to delete this post? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDelete}
              disabled={isDeleting}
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
