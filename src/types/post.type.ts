// Base Type
export type Author = {
  id: number;
  username: string;
  name: string;
  avatarUrl?: string;
};

// Get Post
export type GetPostResponse = {
  success: boolean;
  message: string;
  data: {
    id: number;
    imageUrl: string;
    caption: string;
    createdAt: string;
    author: Author;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
  };
};

// Create Post
export type CreatePostRequest = {
  image: File | Blob;
  caption?: string;
};
export type CreatePostResponse = {
  success: boolean;
  message: string;
  data: {
    id: number;
    imageUrl: string;
    caption: string;
    createdAt: string;
    author: Author;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
  };
};

// Delete Post
export type DeletePostResponse = {
  success: boolean;
  message: string;
  data: {
    deleted: boolean;
  };
};
