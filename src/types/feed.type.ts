// Base Type
export type Author = {
  id: number;
  username: string;
  name: string;
  avatarUrl?: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type Item = {
  id: number;
  imageUrl: string;
  caption: string;
  createdAt: string;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
};

// Get Feed
export type FeedItem = Item & {
  author: Author;
};
export type GetFeedRequest = {
  page: number;
  limit: number;
};
export type GetFeedResponse = {
  success: boolean;
  message: string;
  data: {
    items: FeedItem[];
    pagination: Pagination;
  };
};
