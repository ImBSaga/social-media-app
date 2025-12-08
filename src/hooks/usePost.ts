import { useQuery } from '@tanstack/react-query';
// Service
import { getPostService } from '@/services/post.service';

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
