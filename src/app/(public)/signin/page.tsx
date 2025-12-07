'use client';

import SigninForm from './partials/signin-form';

export default function Signin() {
  return (
    <main className="flex flex-col justify-center min-h-screen w-[80vw] max-w-[400px] gap-5 overflow-auto mx-auto">
      <div>Signin</div>
      <SigninForm />
    </main>
  );
}
