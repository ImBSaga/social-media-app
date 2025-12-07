// Base Type
export type Counts = {
  post: number;
  followers: number;
  following: number;
  likes: number;
};

export type User = {
  id: number;
  username: string;
  name: string;
  avatarUrl?: string;
  isFollowedByMe: boolean;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type Post = {
  id: number;
  imageUrl: string;
  caption: string;
  createdAt: string;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
};

export type Author = {
  id: number;
  username: string;
  name: string;
  avatarUrl?: string;
};

// Get User by Username
export type GetUserByUsernameResponse = {
  success: boolean;
  message: string;
  data: {
    id: number;
    name: string;
    username: string;
    bio: string;
    avatarUrl: string;
    email: string;
    phone: string;
    counts: Counts;
    isFollowing: boolean;
    isMe: boolean;
  };
};

// Get Users by Username's Follower
export type GetUsersByUsernameFollowerRequest = {
  username: string;
  page?: number;
  limit?: number;
};

export type GetUsersByUsernameFollowerResponse = {
  success: boolean;
  message: string;
  data: {
    users: User[];
    pagination: Pagination;
  };
};

// Get Users by Username's Followings
export type GetUsersByUsernameFollowingRequest = {
  username: string;
  page?: number;
  limit?: number;
};

export type GetUsersByUsernameFollowingResponse = {
  success: boolean;
  message: string;
  data: {
    users: User[];
    pagination: Pagination;
  };
};

// Get User Posts
export type GetUserPost = Post & {
  author: Author;
};
export type GetUserPostsRequest = {
  username: string;
  page?: number;
  limit?: number;
};

export type GetUserPostsResponse = {
  success: boolean;
  message: string;
  data: {
    posts: GetUserPost[];
    pagination: Pagination;
  };
};

// Get User Liked Posts
export type GetUserLikedPostsRequest = {
  username: string;
  page?: number;
  limit?: number;
};

export type GetUserLikedPostsResponse = {
  success: boolean;
  message: string;
  data: {
    posts: GetUserPost[];
    pagination: Pagination;
  };
};
