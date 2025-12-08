'use client';

import { useRouter } from 'next/navigation';
import { Loader2, ImagePlus } from 'lucide-react';

// Shadcn
import { Button } from '@/components/ui/atoms/button';
import { Input } from '@/components/ui/atoms/input';
import { Label } from '@/components/ui/atoms/label';
import { Textarea } from '@/components/ui/atoms/textarea';

// Hooks
import { useCreatePost } from '@/hooks/usePost';

export default function AddPost() {
  // Router
  const router = useRouter();
  const { form, onSubmit, isPending, imagePreview, handleImageChange } =
    useCreatePost();

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Create New Post</h1>
        <p className="text-gray-500">Share your moment with the world</p>
      </div>

      {/* Form */}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-full aspect-square overflow-hidden rounded-lg border-2 border-gray-200 bg-gray-50">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Post preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                <div className="text-center">
                  <ImagePlus className="h-16 w-16 mx-auto mb-2" />
                  <p className="text-sm">Click below to select an image</p>
                </div>
              </div>
            )}
          </div>
          <Label
            htmlFor="image-upload"
            className="cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            {imagePreview ? 'Change Image' : 'Select Image'}
          </Label>
          <Input
            id="image-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="caption">Caption</Label>
          <Textarea
            id="caption"
            placeholder="Write a caption for your post..."
            className="flex min-h-[100px] w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            {...form.register('caption')}
          />
          {form.formState.errors.caption && (
            <p className="text-sm text-red-500">
              {form.formState.errors.caption.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Post
        </Button>

        <div className="h-20"></div>
      </form>

      {/* Navigation */}
      <div className="fixed bottom-14 left-0 right-0 bg-amber-100 border-t border-border flex justify-around items-center h-16 max-w-md mx-auto z-10">
        <Button onClick={() => router.push('/timeline')}>Home</Button>
        <Button onClick={() => router.push('/post/add-post')}>Post</Button>
        <Button onClick={() => router.push('/profile')}>Profile</Button>
      </div>
    </main>
  );
}
