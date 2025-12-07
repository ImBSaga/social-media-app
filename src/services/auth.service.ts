import { api } from '@/lib/api/axiosInstance';

// Types
import type { SigninResponse, SignupResponse } from '@/types/auth.type';
import type {
  SigninTypes,
  SignupTypes,
} from '@/lib/validation/auth.validation';

const prefix = '/api/auth';

// Signup
export const signupService = async (
  data: SignupTypes,
): Promise<SignupResponse> => {
  const res = await api.post<SignupResponse>(`${prefix}/register`, data);
  return res.data;
};

// Signin
export const signinService = async (
  data: SigninTypes,
): Promise<SigninResponse> => {
  const res = await api.post<SigninResponse>(`${prefix}/login`, data);
  return res.data;
};
