import { api } from '@/lib/api/axiosInstance';

// Types
import type { GetFeedResponse, GetFeedRequest } from '@/types/feed.type';

const prefix = '/api/feed';

// Get Feed
export const getFeedService = async (
  params: GetFeedRequest,
): Promise<GetFeedResponse> => {
  const res = await api.get<GetFeedResponse>(`${prefix}`, { params });
  return res.data;
};
