'use client';

import SignupForm from './partials/signup-form';

export default function Signup() {
  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto">
      <div>SignUp</div>
      <SignupForm />
    </main>
  );
}
