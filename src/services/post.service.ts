import { api } from '@/lib/api/axiosInstance';

// Types
import type { GetPostResponse } from '@/types/post.type';

const prefix = '/api/posts';

// Get Post
export const getPostService = async (id: number): Promise<GetPostResponse> => {
  const res = await api.get<GetPostResponse>(`${prefix}/${id}`);
  return res.data;
};
