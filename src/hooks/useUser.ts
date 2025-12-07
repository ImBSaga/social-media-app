import { useQuery } from '@tanstack/react-query';

// Service
import {
  getUserByUsernameService,
  getUserByUsernameFollowerService,
  getUserByUsernameFollowingService,
  getUserPostsService,
  getUserLikedPostsService,
} from '@/services/user.service';
import type {
  GetUsersByUsernameFollowerRequest,
  GetUsersByUsernameFollowingRequest,
  GetUserPostsRequest,
  GetUserLikedPostsRequest,
} from '@/types/user.type';

// Get User By Username
export const useGetUserByUsername = (username: string) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user-by-username', username],
    queryFn: () => getUserByUsernameService(username),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get User Followers
export const useGetUserFollowers = (
  params: GetUsersByUsernameFollowerRequest,
) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user-followers', params],
    queryFn: () => getUserByUsernameFollowerService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get User Following
export const useGetUserFollowing = (
  params: GetUsersByUsernameFollowingRequest,
) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user-following', params],
    queryFn: () => getUserByUsernameFollowingService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get User Posts
export const useGetUserPosts = (params: GetUserPostsRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user-posts', params],
    queryFn: () => getUserPostsService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};

// Get User Liked Posts
export const useGetUserLikedPosts = (params: GetUserLikedPostsRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user-liked-posts', params],
    queryFn: () => getUserLikedPostsService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};
