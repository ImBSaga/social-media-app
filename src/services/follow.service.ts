import { api } from '@/lib/api/axiosInstance';

// Types
import type { FollowResponse } from '@/types/follow.type';

const prefix = '/api/follow';

// Follow
export const followService = async (
  username: string,
): Promise<FollowResponse> => {
  const res = await api.post<FollowResponse>(`${prefix}/${username}`);
  return res.data;
};

// Unfollow
export const unfollowService = async (
  username: string,
): Promise<FollowResponse> => {
  const res = await api.delete<FollowResponse>(`${prefix}/${username}`);
  return res.data;
};
