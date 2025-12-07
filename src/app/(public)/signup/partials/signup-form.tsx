import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Shadcn
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/molecules/form';
import { Input } from '@/components/ui/atoms/input';
import { Button } from '@/components/ui/atoms/button';

// Hooks
import { useSignup } from '@/hooks/useAuth';

export default function SignupForm() {
  const { form, onSubmit, isPending, isError, error, isSuccess } = useSignup();

  // Redirect after success
  const router = useRouter();
  useEffect(() => {
    if (isSuccess) {
      router.push('/timeline');
    }
  }, [isSuccess]);

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {/* Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Username */}
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Enter your username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Enter your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Phone */}
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number Phone</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your number phone"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit */}
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? 'Registering...' : 'Submit'}
        </Button>

        {/* Singin link */}
        <div className="flex-center gap-1 text-text-sm font-semibold text-neutral-950 md:text-text-md">
          <p>Already have an account?</p>
          <Link href="/signin" className="text-primary-500">
            Signin
          </Link>
        </div>

        {/* Status */}
        {isError && (
          <p className="text-red-500 text-sm">{(error as Error)?.message}</p>
        )}
        {isSuccess && (
          <p className="text-green-600 text-sm">Registered successfully!</p>
        )}
      </form>
    </Form>
  );
}
