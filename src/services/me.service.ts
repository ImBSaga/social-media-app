import { api } from '@/lib/api/axiosInstance';

// Types
import type {
  GetMeResponse,
  GetMePostsRequest,
  GetMePostsResponse,
  GetMeSavedPostsRequest,
  GetMeSavedPostsResponse,
  UpdateMeRequest,
  UpdateMeResponse,
} from '@/types/me.type';

const prefix = '/api/me';

// Get Me
export const getMeService = async (): Promise<GetMeResponse> => {
  const res = await api.get<GetMeResponse>(`${prefix}`);
  return res.data;
};

// Get Me Posts
export const getMePostsService = async (
  params: GetMePostsRequest,
): Promise<GetMePostsResponse> => {
  const res = await api.get<GetMePostsResponse>(`${prefix}/posts`, {
    params,
  });
  return res.data;
};

// Update Me
export const updateMeService = async (
  data: UpdateMeRequest,
): Promise<UpdateMeResponse> => {
  const formData = new FormData();
  if (data.name) formData.append('name', data.name);
  if (data.username) formData.append('username', data.username);
  if (data.phone) formData.append('phone', data.phone);
  if (data.bio) formData.append('bio', data.bio);
  if (data.avatar) formData.append('avatar', data.avatar);

  const res = await api.patch<UpdateMeResponse>(`${prefix}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};

// Get Me Saved Posts
export const getMeSavedPostsService = async (
  params: GetMeSavedPostsRequest,
): Promise<GetMeSavedPostsResponse> => {
  const res = await api.get<GetMeSavedPostsResponse>(`${prefix}/saved`, {
    params,
  });
  return res.data;
};
