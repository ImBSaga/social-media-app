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
import { useSignin } from '@/hooks/useAuth';

export default function SigninForm() {
  const { form, onSubmit, isPending, isError, error, isSuccess } = useSignin();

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
        {/* Email */}
        <FormField
          control={form.control}
          name="email"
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
          {isPending ? 'Signing...' : 'Submit'}
        </Button>

        {/* Signup link */}
        <div className="flex-center gap-1 text-text-sm font-semibold text-neutral-950 md:text-text-md">
          <p>Don't have an account?</p>
          <Link href="/signup" className="text-primary-500">
            Signup
          </Link>
        </div>

        {/* Status */}
        {isError && (
          <p className="text-red-500 text-sm">{(error as Error)?.message}</p>
        )}
        {isSuccess && (
          <p className="text-green-600 text-sm">Signed in successfully!</p>
        )}
      </form>
    </Form>
  );
}
