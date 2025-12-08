import { useMutation, useQueryClient } from '@tanstack/react-query';
import { followService, unfollowService } from '@/services/follow.service';
import { toast } from 'sonner';

export const useFollow = () => {
  const queryClient = useQueryClient();

  const followMutation = useMutation({
    mutationFn: followService,
    onMutate: async (username: string) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['me-followers'] });
      await queryClient.cancelQueries({ queryKey: ['me-following'] });
      await queryClient.cancelQueries({ queryKey: ['me'] });
      await queryClient.cancelQueries({ queryKey: ['user-followers'] });
      await queryClient.cancelQueries({ queryKey: ['user-following'] });
      await queryClient.cancelQueries({ queryKey: ['user-by-username'] });

      // Snapshot the previous values
      const previousData = {
        followers: queryClient.getQueriesData({ queryKey: ['me-followers'] }),
        following: queryClient.getQueriesData({ queryKey: ['me-following'] }),
        me: queryClient.getQueryData(['me']),
        userFollowers: queryClient.getQueriesData({
          queryKey: ['user-followers'],
        }),
        userFollowing: queryClient.getQueriesData({
          queryKey: ['user-following'],
        }),
        userByUsername: queryClient.getQueriesData({
          queryKey: ['user-by-username'],
        }),
      };

      // Optimistically update all followers queries
      queryClient.setQueriesData({ queryKey: ['me-followers'] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            users: old.data.users.map((user: any) =>
              user.username === username
                ? { ...user, isFollowedByMe: true }
                : user,
            ),
          },
        };
      });

      // Optimistically update all following queries
      queryClient.setQueriesData({ queryKey: ['me-following'] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            users: old.data.users.map((user: any) =>
              user.username === username
                ? { ...user, isFollowedByMe: true }
                : user,
            ),
          },
        };
      });

      // Optimistically update user-followers queries
      queryClient.setQueriesData(
        { queryKey: ['user-followers'] },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              users: old.data.users.map((user: any) =>
                user.username === username
                  ? { ...user, isFollowedByMe: true }
                  : user,
              ),
            },
          };
        },
      );

      // Optimistically update user-following queries
      queryClient.setQueriesData(
        { queryKey: ['user-following'] },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              users: old.data.users.map((user: any) =>
                user.username === username
                  ? { ...user, isFollowedByMe: true }
                  : user,
              ),
            },
          };
        },
      );

      // Optimistically update user-by-username queries
      queryClient.setQueriesData(
        { queryKey: ['user-by-username'] },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              isFollowedByMe: true,
            },
          };
        },
      );

      // Optimistically update stats
      queryClient.setQueryData(['me'], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            stats: {
              ...old.data.stats,
              following: (old.data.stats.following || 0) + 1,
            },
          },
        };
      });

      return previousData;
    },
    onError: (err, username, context) => {
      // Rollback on error
      if (context) {
        context.followers.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.following.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.userFollowers.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.userFollowing.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.userByUsername.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        if (context.me) {
          queryClient.setQueryData(['me'], context.me);
        }
      }
      toast.error('Failed to follow user');
    },
    onSuccess: () => {
      toast.success('Successfully followed user');
    },
    onSettled: () => {
      // Refetch to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['me-followers'] });
      queryClient.invalidateQueries({ queryKey: ['me-following'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
      queryClient.invalidateQueries({ queryKey: ['user-followers'] });
      queryClient.invalidateQueries({ queryKey: ['user-following'] });
      queryClient.invalidateQueries({ queryKey: ['user-by-username'] });
    },
  });

  const unfollowMutation = useMutation({
    mutationFn: unfollowService,
    onMutate: async (username: string) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['me-followers'] });
      await queryClient.cancelQueries({ queryKey: ['me-following'] });
      await queryClient.cancelQueries({ queryKey: ['me'] });
      await queryClient.cancelQueries({ queryKey: ['user-followers'] });
      await queryClient.cancelQueries({ queryKey: ['user-following'] });
      await queryClient.cancelQueries({ queryKey: ['user-by-username'] });

      // Snapshot the previous values
      const previousData = {
        followers: queryClient.getQueriesData({ queryKey: ['me-followers'] }),
        following: queryClient.getQueriesData({ queryKey: ['me-following'] }),
        me: queryClient.getQueryData(['me']),
        userFollowers: queryClient.getQueriesData({
          queryKey: ['user-followers'],
        }),
        userFollowing: queryClient.getQueriesData({
          queryKey: ['user-following'],
        }),
        userByUsername: queryClient.getQueriesData({
          queryKey: ['user-by-username'],
        }),
      };

      // Optimistically update all followers queries
      queryClient.setQueriesData({ queryKey: ['me-followers'] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            users: old.data.users.map((user: any) =>
              user.username === username
                ? { ...user, isFollowedByMe: false }
                : user,
            ),
          },
        };
      });

      // Optimistically update all following queries
      queryClient.setQueriesData({ queryKey: ['me-following'] }, (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            users: old.data.users.map((user: any) =>
              user.username === username
                ? { ...user, isFollowedByMe: false }
                : user,
            ),
          },
        };
      });

      // Optimistically update user-followers queries
      queryClient.setQueriesData(
        { queryKey: ['user-followers'] },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              users: old.data.users.map((user: any) =>
                user.username === username
                  ? { ...user, isFollowedByMe: false }
                  : user,
              ),
            },
          };
        },
      );

      // Optimistically update user-following queries
      queryClient.setQueriesData(
        { queryKey: ['user-following'] },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              users: old.data.users.map((user: any) =>
                user.username === username
                  ? { ...user, isFollowedByMe: false }
                  : user,
              ),
            },
          };
        },
      );

      // Optimistically update user-by-username queries
      queryClient.setQueriesData(
        { queryKey: ['user-by-username'] },
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            data: {
              ...old.data,
              isFollowedByMe: false,
            },
          };
        },
      );

      // Optimistically update stats
      queryClient.setQueryData(['me'], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          data: {
            ...old.data,
            stats: {
              ...old.data.stats,
              following: Math.max((old.data.stats.following || 0) - 1, 0),
            },
          },
        };
      });

      return previousData;
    },
    onError: (err, username, context) => {
      // Rollback on error
      if (context) {
        context.followers.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.following.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.userFollowers.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.userFollowing.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        context.userByUsername.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
        if (context.me) {
          queryClient.setQueryData(['me'], context.me);
        }
      }
      toast.error('Failed to unfollow user');
    },
    onSuccess: () => {
      toast.success('Successfully unfollowed user');
    },
    onSettled: () => {
      // Refetch to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['me-followers'] });
      queryClient.invalidateQueries({ queryKey: ['me-following'] });
      queryClient.invalidateQueries({ queryKey: ['me'] });
      queryClient.invalidateQueries({ queryKey: ['user-followers'] });
      queryClient.invalidateQueries({ queryKey: ['user-following'] });
      queryClient.invalidateQueries({ queryKey: ['user-by-username'] });
    },
  });

  const toggleFollow = (username: string, isCurrentlyFollowing: boolean) => {
    if (isCurrentlyFollowing) {
      unfollowMutation.mutate(username);
    } else {
      followMutation.mutate(username);
    }
  };

  return {
    followMutation,
    unfollowMutation,
    toggleFollow,
    isLoading: followMutation.isPending || unfollowMutation.isPending,
  };
};
