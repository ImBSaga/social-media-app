import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { store } from '@/features/store';
import { setCredentials } from '@/features/auth/auth-slice';

// Validation
import {
  signinSchema,
  signupSchema,
  type SigninTypes,
  type SignupTypes,
} from '@/lib/validation/auth.validation';

// Types
import type { SigninResponse, SignupResponse } from '@/types/auth.type';

// Service
import { signinService, signupService } from '@/services/auth.service';

// Signup
export const useSignup = () => {
  // Form
  const form = useForm<SignupTypes>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      phone: '',
      password: '',
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = form;

  // Mutation
  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: async (data: SignupTypes) => signupService(data),
    onSuccess: async (data: SignupResponse) => {
      const payload = data.data || data;
      store.dispatch(
        setCredentials({
          user: payload.user,
          token: payload.token,
        }),
      );
      reset();
    },
    onError: (err: Error) => {
      console.error('Signup error:', err.message);
    },
  });
  const onSubmit = (data: SignupTypes) => {
    mutate(data);
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    isPending,
    isError,
    error,
    isSuccess,
    form,
  };
};

// Signin
export const useSignin = () => {
  // Form
  const form = useForm<SigninTypes>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = form;

  // Mutation
  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationFn: (data: SigninTypes) => signinService(data),
    onSuccess: (data: SigninResponse) => {
      const payload = data.data || data;
      store.dispatch(
        setCredentials({
          user: payload.user,
          token: payload.token,
        }),
      );
      reset();
    },
    onError: (err: Error) => {
      console.error('Signup error:', err.message);
    },
  });
  const onSubmit = (data: SigninTypes) => {
    mutate(data);
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    isPending,
    isError,
    error,
    isSuccess,
    form,
  };
};
