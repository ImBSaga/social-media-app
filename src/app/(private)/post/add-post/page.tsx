'use client';

import { useRouter } from 'next/navigation';
import { Loader2, ImagePlus, Home, PlusSquare, User } from 'lucide-react';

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
    <main className="relative min-h-screen bg-black text-white pb-32">
      {/* Background Glowing Ambient Orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] h-[300px] w-[300px] rounded-full bg-indigo-900/15 blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[-10%] h-[300px] w-[300px] rounded-full bg-pink-900/10 blur-[100px] animate-pulse-slow-delayed" />
      </div>

      <div className="w-[90vw] max-w-[400px] mx-auto pt-12 flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-xl font-bold tracking-tight">Create New Post</h1>
          <p className="text-xs text-zinc-400 mt-1">Share your moment with the world</p>
        </div>

        {/* Form Container */}
        <form onSubmit={form.handleSubmit(onSubmit)} className="border border-white/5 bg-zinc-950/40 backdrop-blur-md rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-full aspect-square overflow-hidden rounded-xl border border-dashed border-white/10 hover:border-white/20 bg-zinc-900/20 flex items-center justify-center transition-all cursor-pointer group/upload" onClick={() => document.getElementById('image-upload')?.click()}>
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Post preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-center p-6 space-y-3">
                  <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mx-auto text-indigo-400 group-hover/upload:bg-indigo-500/20 group-hover/upload:scale-105 transition-all">
                    <ImagePlus className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Upload image thumbnail</p>
                    <p className="text-[10px] text-zinc-400 mt-1">Supports PNG, JPG, or WEBP up to 5MB</p>
                  </div>
                </div>
              )}
            </div>
            <Label
              htmlFor="image-upload"
              className="inline-flex items-center justify-center h-9 px-4 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/5 hover:border-white/10 cursor-pointer transition-all active:scale-95"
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
            <Label htmlFor="caption" className="text-xs font-semibold text-zinc-300">Caption</Label>
            <Textarea
              id="caption"
              placeholder="Write an elegant caption for your Space post..."
              className="flex min-h-[100px] w-full rounded-xl border border-white/10 bg-zinc-900/30 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all resize-none"
              {...form.register('caption')}
            />
            {form.formState.errors.caption && (
              <p className="text-xs text-red-400 mt-1">
                {form.formState.errors.caption.message}
              </p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-xs tracking-wide shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all disabled:opacity-50" 
            disabled={isPending}
          >
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Post
          </Button>
        </form>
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
          className="flex flex-col items-center justify-center gap-1 text-indigo-400 transition-colors py-2 px-4 rounded-xl bg-white/5"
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

