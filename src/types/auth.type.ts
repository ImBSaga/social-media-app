// Types
export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string;
};
export type AuthContextType = {
  user: User | null;
  token: string | null;
  signin: (data: SigninResponse) => void;
  logout: () => void;
  isLoading: boolean;
};

// Signup
export type SignupResponse = {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
};

// Signin
export type SigninResponse = {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
};
