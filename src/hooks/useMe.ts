import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

// Validation
import { meSchema, type MeTypes } from '@/lib/validation/me.validation';

// Service
import {
  getMePostsService,
  getMeSavedPostsService,
  getMeService,
  updateMeService,
  getMeFollowersService,
  getMeFollowingService,
} from '@/services/me.service';
import type {
  GetMePostsRequest,
  GetMeSavedPostsRequest,
  UpdateMeRequest,
  GetMeFollowersRequest,
  GetMeFollowingRequest,
} from '@/types/me.type';

// Get Me
export const useGetMe = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['me'],
    queryFn: getMeService,
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get Me Posts
export const useGetMePosts = (params: GetMePostsRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['me-posts', params],
    queryFn: () => getMePostsService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Update Me
export const useUpdateMe = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  // Get Me Data
  const { data: meData, isLoading: isMeLoading } = useGetMe();

  // State
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const form = useForm<MeTypes>({
    resolver: zodResolver(meSchema),
    defaultValues: {
      name: '',
      username: '',
      phone: '',
      bio: '',
    },
  });
  const { reset } = form;

  // Pre-fill form
  useEffect(() => {
    if (meData?.data?.profile) {
      const { name, username, phone, bio, avatarUrl } = meData.data.profile;
      reset({
        name: name || '',
        username: username || '',
        phone: phone || '',
        bio: bio || '',
      });
      if (avatarUrl) {
        setAvatarPreview(avatarUrl);
      }
    }
  }, [meData, reset]);

  // Handle Avatar
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const { mutate, isPending } = useMutation({
    mutationFn: (data: UpdateMeRequest) => updateMeService(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      toast.success('Profile updated successfully');
      router.push('/profile');
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update profile');
    },
  });

  const onSubmit = (data: MeTypes) => {
    mutate({
      ...data,
      avatar: avatarFile,
    });
  };

  return {
    form,
    onSubmit,
    isPending,
    isMeLoading,
    avatarPreview,
    handleAvatarChange,
  };
};

// Get Me Saved Posts
export const useGetMeSavedPosts = (params: GetMeSavedPostsRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['me-saved-posts', params],
    queryFn: () => getMeSavedPostsService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get Me Followers
export const useGetMeFollowers = (params: GetMeFollowersRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['me-followers', params],
    queryFn: () => getMeFollowersService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get Me Following
export const useGetMeFollowing = (params: GetMeFollowingRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['me-following', params],
    queryFn: () => getMeFollowingService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};
