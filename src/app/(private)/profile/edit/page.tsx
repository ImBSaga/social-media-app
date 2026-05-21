'use client';

import { useRouter } from 'next/navigation';
import { Loader2, Upload } from 'lucide-react';

// Shadcn
import { Button } from '@/components/ui/atoms/button';
import { Input } from '@/components/ui/atoms/input';
import { Label } from '@/components/ui/atoms/label';
import { Textarea } from '@/components/ui/atoms/textarea';

// Hooks
import { useUpdateMe } from '@/hooks/useMe';

export default function EditProfile() {
  const router = useRouter();
  const {
    form,
    onSubmit,
    isPending,
    isMeLoading,
    avatarPreview,
    handleAvatarChange,
  } = useUpdateMe();

  if (isMeLoading) {
    return <div>Loading...</div>;
  }

  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <p className="text-gray-500">Update your personal information</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-gray-200">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Avatar preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                <Upload className="h-8 w-8" />
              </div>
            )}
          </div>
          <Label
            htmlFor="avatar-upload"
            className="cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            Change Profile Photo
          </Label>
          <Input
            id="avatar-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" {...form.register('name')} />
          {form.formState.errors.name && (
            <p className="text-sm text-red-500">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" {...form.register('username')} />
          {form.formState.errors.username && (
            <p className="text-sm text-red-500">
              {form.formState.errors.username.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...form.register('phone')} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            className="flex min-h-[80px] w-full rounded-md border border-input px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            {...form.register('bio')}
          />
        </div>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Changes
        </Button>
        <div className="flex gap-4 pt-4">
          <Button
            type="button"
            variant="outline"
            className="w-full bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
        </div>
      </form>
    </main>
  );
}
