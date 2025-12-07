import { api } from '@/lib/api/axiosInstance';

// Types
import type {
  GetUserByUsernameResponse,
  GetUsersByUsernameFollowerRequest,
  GetUsersByUsernameFollowerResponse,
  GetUsersByUsernameFollowingRequest,
  GetUsersByUsernameFollowingResponse,
  GetUserPostsRequest,
  GetUserPostsResponse,
  GetUserLikedPostsRequest,
  GetUserLikedPostsResponse,
} from '@/types/user.type';

const prefix = '/api/users';

// Get User by Username
export const getUserByUsernameService = async (
  username: string,
): Promise<GetUserByUsernameResponse> => {
  const res = await api.get<GetUserByUsernameResponse>(`${prefix}/${username}`);
  return res.data;
};

// Get User by Username Follower
export const getUserByUsernameFollowerService = async (
  params: GetUsersByUsernameFollowerRequest,
): Promise<GetUsersByUsernameFollowerResponse> => {
  const res = await api.get<GetUsersByUsernameFollowerResponse>(
    `${prefix}/${params.username}/followers`,
    {
      params,
    },
  );
  return res.data;
};

// Get User by Username Following
export const getUserByUsernameFollowingService = async (
  params: GetUsersByUsernameFollowingRequest,
): Promise<GetUsersByUsernameFollowingResponse> => {
  const res = await api.get<GetUsersByUsernameFollowingResponse>(
    `${prefix}/${params.username}/following`,
    {
      params,
    },
  );
  return res.data;
};

// Get User Posts
export const getUserPostsService = async (
  params: GetUserPostsRequest,
): Promise<GetUserPostsResponse> => {
  const res = await api.get<GetUserPostsResponse>(
    `${prefix}/${params.username}/posts`,
    {
      params: {
        page: params.page,
        limit: params.limit,
      },
    },
  );
  return res.data;
};

// Get User Liked Posts
export const getUserLikedPostsService = async (
  params: GetUserLikedPostsRequest,
): Promise<GetUserLikedPostsResponse> => {
  const res = await api.get<GetUserLikedPostsResponse>(
    `${prefix}/${params.username}/likes`,
    {
      params: {
        page: params.page,
        limit: params.limit,
      },
    },
  );
  return res.data;
};
