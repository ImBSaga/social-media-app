import { useQuery } from '@tanstack/react-query';

// Service
import { getFeedService } from '@/services/feed.service';
import type { GetFeedRequest } from '@/types/feed.type';

// Get Feed
export const useGetFeed = (params: GetFeedRequest) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['feed', params],
    queryFn: () => getFeedService(params),
  });

  return {
    data,
    isLoading,
    isError,
    error,
  };
};
