import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, Loader2, Github } from 'lucide-react';

// Shadcn Card & Form Components
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/molecules/form';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/molecules/card';
import { Input } from '@/components/ui/atoms/input';
import { Button } from '@/components/ui/atoms/button';

// Hooks
import { useSignin } from '@/hooks/useAuth';

export default function SigninForm() {
  const { form, onSubmit, isPending, isError, error, isSuccess } = useSignin();
  const [showPassword, setShowPassword] = useState(false);

  // Redirect after success
  const router = useRouter();
  useEffect(() => {
    if (isSuccess) {
      router.push('/timeline');
    }
  }, [isSuccess]);

  return (
    <Card className="border-white/5 bg-slate-950/40 backdrop-blur-2xl shadow-2xl rounded-2xl w-full max-w-[420px] p-2 relative overflow-hidden animate-glow-pulse">
      {/* Visual ambient accent inside the card */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-pink-500/5 blur-xl pointer-events-none" />

      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl font-extrabold tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Welcome Back
        </CardTitle>
        <CardDescription className="text-slate-400 text-xs mt-1">
          Enter your details below to log into your account
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            className="flex flex-col gap-4"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            {/* Email Field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-slate-300 font-semibold text-xs tracking-wide">
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                        <Mail className="size-4" />
                      </div>
                      <Input
                        type="email"
                        placeholder="name@example.com"
                        className="pl-9 h-11 bg-slate-900/40 border-white/5 text-slate-200 placeholder:text-slate-500 focus-visible:border-indigo-500/50 focus-visible:ring-indigo-500/20 rounded-xl transition-all"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-red-400 text-[11px] font-medium mt-1" />
                </FormItem>
              )}
            />

            {/* Password Field */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-slate-300 font-semibold text-xs tracking-wide">
                      Password
                    </FormLabel>
                    <Link
                      href="#"
                      className="text-[11px] text-indigo-400 hover:text-indigo-300 transition-colors hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <FormControl>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                        <Lock className="size-4" />
                      </div>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        className="pl-9 pr-10 h-11 bg-slate-900/40 border-white/5 text-slate-200 placeholder:text-slate-500 focus-visible:border-indigo-500/50 focus-visible:ring-indigo-500/20 rounded-xl transition-all"
                        {...field}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-300 transition-colors outline-none"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage className="text-red-400 text-[11px] font-medium mt-1" />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-11 mt-2 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-95 text-white font-bold rounded-xl active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.2)] border-0"
              disabled={isPending}
            >
              {isPending ? (
                <span className="flex items-center gap-2 justify-center">
                  <Loader2 className="size-4 animate-spin text-white" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </Button>

            {/* Social Separator */}
            {/* <div className="relative flex items-center my-2 py-1 select-none">
              <div className="flex-grow border-t border-white/5" />
              <span className="flex-shrink mx-3 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                Or continue with
              </span>
              <div className="flex-grow border-t border-white/5" />
            </div> */}

            {/* Social Logins */}
            {/* <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="h-10 border border-white/5 hover:border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:text-white rounded-xl transition-all text-slate-300 font-semibold flex items-center justify-center gap-2 text-xs cursor-pointer select-none"
              >
               
                <svg className="size-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.51 0-6.357-2.827-6.357-6.314 0-3.488 2.847-6.315 6.357-6.315 1.572 0 3.01.577 4.117 1.532l3.053-3.053C19.1 2.454 15.89 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.787 0 10.613-4.14 11.517-9.585H12.24z" />
                </svg>
                Google
              </button>
              <button
                type="button"
                className="h-10 border border-white/5 hover:border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:text-white rounded-xl transition-all text-slate-300 font-semibold flex items-center justify-center gap-2 text-xs cursor-pointer select-none"
              >
                <Github className="size-4 shrink-0" />
                GitHub
              </button>
            </div> */}

            {/* Status alerts */}
            {isError && (
              <div className="mt-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-red-400 shrink-0" />
                <p className="font-medium">{(error as Error)?.message || 'Sign in failed. Check your inputs.'}</p>
              </div>
            )}
            {isSuccess && (
              <div className="mt-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
                <p className="font-medium">Welcome back! Redirecting...</p>
              </div>
            )}
          </form>
        </Form>
      </CardContent>

      <CardFooter className="flex justify-center border-t border-white/5 pt-4 pb-2 text-xs">
        <p className="text-slate-400 font-medium">
          Don't have an account?{' '}
          <Link
            href="/signup"
            className="text-indigo-400 font-bold hover:text-indigo-300 hover:underline transition-colors ml-1"
          >
            Sign up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
