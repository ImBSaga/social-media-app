// Base Type
export type Stats = {
  posts: number;
  followers: number;
  following: number;
  likes: number;
};

export type Profile = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  bio: string;
  avatarUrl: string;
  createdAt: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type Author = {
  id: number;
  username: string;
  name: string;
  avatarUrl: string;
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

export type Post = {
  id: number;
  imageUrl: string;
  caption: string;
  createdAt: string;
};

export type User = {
  id: number;
  username: string;
  name: string;
  avatarUrl: string;
  isFollowedByMe: boolean;
};

// Get Me
export type GetMeResponse = {
  success: boolean;
  message: string;
  data: {
    profile: Profile;
    stats: Stats;
  };
};

// Get Me Posts
export type GetMePostItem = Item & {
  author: Author;
};
export type GetMePostsRequest = {
  page: number;
  limit: number;
};

export type GetMePostsResponse = {
  success: boolean;
  message: string;
  data: {
    items: GetMePostItem[];
    pagination: Pagination;
  };
};

// Update Me
export type UpdateMeRequest = {
  name?: string;
  username?: string;
  phone?: string;
  bio?: string;
  avatar?: File | Blob | null;
};
export type UpdateMeResponse = {
  success: boolean;
  message: string;
  data: {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    bio: string;
    avatarUrl: string;
    updatedAt: string;
  };
};

// Get Me Saved Posts
export type GetMeSavedPostsRequest = {
  page: number;
  limit: number;
};

export type GetMeSavedPostsResponse = {
  success: boolean;
  message: string;
  data: {
    posts: GetMePostItem[];
    pagination: Pagination;
  };
};

// Get Me Followers
export type GetMeFollowersRequest = {
  page: number;
  limit: number;
};

export type GetMeFollowersResponse = {
  success: boolean;
  message: string;
  data: {
    users: User[];
    pagination: Pagination;
  };
};

// Get Me Following
export type GetMeFollowingRequest = {
  page: number;
  limit: number;
};

export type GetMeFollowingResponse = {
  success: boolean;
  message: string;
  data: {
    users: User[];
    pagination: Pagination;
  };
};
