import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useState } from 'react';

// Validation
import { postSchema, type PostTypes } from '@/lib/validation/post.validation';

// Service
import {
  getPostService,
  createPostService,
  deletePostService,
} from '@/services/post.service';

// Types
import type { CreatePostRequest } from '@/types/post.type';

// Get Post
export const useGetPost = (id: number) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['post', id],
    queryFn: () => getPostService(id),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Create Post
export const useCreatePost = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  // State
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const form = useForm<PostTypes>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      caption: '',
    },
  });

  // Handle Image
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const { mutate, isPending } = useMutation({
    mutationFn: (data: CreatePostRequest) => createPostService(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post'] });
      queryClient.invalidateQueries({ queryKey: ['me-posts'] });
      toast.success('Post created successfully');
      router.push('/timeline');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create post');
    },
  });

  const onSubmit = (data: PostTypes) => {
    if (!imageFile) {
      toast.error('Please select an image');
      return;
    }

    mutate({
      image: imageFile,
      caption: data.caption,
    });
  };

  return {
    form,
    onSubmit,
    isPending,
    imagePreview,
    handleImageChange,
  };
};

// Delete Post
export const useDeletePost = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: (id: number) => deletePostService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['post'] });
      queryClient.invalidateQueries({ queryKey: ['me-posts'] });
      toast.success('Post deleted successfully');
      router.push('/timeline');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to delete post');
    },
  });

  const onSubmit = (id: number) => {
    mutate(id);
  };

  return {
    onSubmit,
    isPending,
  };
};
