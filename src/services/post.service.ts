import { api } from '@/lib/api/axiosInstance';

// Types
import type {
  GetPostResponse,
  CreatePostRequest,
  CreatePostResponse,
  DeletePostResponse,
} from '@/types/post.type';

const prefix = '/api/posts';

// Get Post
export const getPostService = async (id: number): Promise<GetPostResponse> => {
  const res = await api.get<GetPostResponse>(`${prefix}/${id}`);
  return res.data;
};

// Create Post
export const createPostService = async (
  data: CreatePostRequest,
): Promise<CreatePostResponse> => {
  const formData = new FormData();
  if (data.image) formData.append('image', data.image);
  if (data.caption) formData.append('caption', data.caption);

  const res = await api.post<CreatePostResponse>(`${prefix}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};

// Delete Post
export const deletePostService = async (
  id: number,
): Promise<DeletePostResponse> => {
  const res = await api.delete<DeletePostResponse>(`${prefix}/${id}`);
  return res.data;
};
