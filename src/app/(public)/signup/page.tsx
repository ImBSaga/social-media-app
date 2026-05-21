'use client';

import SignupForm from './partials/signup-form';
import { Sparkles, Users, Compass } from 'lucide-react';

export default function Signup() {
  return (
    <main className="min-h-screen w-full grid lg:grid-cols-12 bg-black overflow-x-hidden relative selection:bg-indigo-500/30 selection:text-white">
      {/* Background Decorative Glow (Mobile-only & global depth) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-10 right-10 w-[200px] h-[200px] rounded-full bg-purple-600/5 blur-[80px] pointer-events-none z-0" />

      {/* Left Column - Stunning Ambient Brand Panel (Visible on Desktop) */}
      <section className="lg:col-span-5 xl:col-span-5 hidden lg:flex flex-col justify-between p-12 bg-linear-to-b from-slate-950 via-black to-zinc-950 border-r border-white/5 relative overflow-hidden z-10 select-none">
        {/* Layered Floating Glow Orbs */}
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-indigo-600/10 blur-[100px] animate-pulse-slow" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-purple-600/10 blur-[120px] animate-pulse-slow-delayed" />
        
        {/* Brand Header */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="flex-center size-10 rounded-xl bg-linear-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            <Sparkles className="size-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
              Space <span className="text-text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">Beta</span>
            </h1>
            <p className="text-xs text-slate-400">Next-gen social space</p>
          </div>
        </div>

        {/* Visual Showcase (Mock Interactive Cards) */}
        <div className="my-auto relative flex flex-col gap-6 items-center py-10">
          {/* Main Community Card */}
          <div className="w-full max-w-[360px] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl relative z-20 animate-float">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
            
            {/* Community title */}
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-md">
                <Compass className="size-5 text-white animate-spin-slow" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-white">Global Space</h3>
                <p className="text-xs text-slate-400">12.4k connected minds</p>
              </div>
              <span className="ml-auto flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live
              </span>
            </div>

            {/* Avatars Grid */}
            <div className="mb-4">
              <p className="text-xs text-slate-300 font-medium mb-2.5">Active creators online right now</p>
              <div className="flex items-center">
                {/* Stacked Avatar Bubbles */}
                <div className="flex -space-x-2.5 overflow-hidden">
                  <div className="inline-block size-8 rounded-full ring-2 ring-slate-950 bg-gradient-to-tr from-indigo-400 to-indigo-600 flex-center font-bold text-white text-[10px]">SC</div>
                  <div className="inline-block size-8 rounded-full ring-2 ring-slate-950 bg-gradient-to-tr from-purple-400 to-purple-600 flex-center font-bold text-white text-[10px]">AM</div>
                  <div className="inline-block size-8 rounded-full ring-2 ring-slate-950 bg-gradient-to-tr from-pink-400 to-pink-600 flex-center font-bold text-white text-[10px]">TK</div>
                  <div className="inline-block size-8 rounded-full ring-2 ring-slate-950 bg-gradient-to-tr from-emerald-400 to-emerald-600 flex-center font-bold text-white text-[10px]">HL</div>
                </div>
                <span className="text-xs text-slate-400 font-semibold ml-3">
                  +1,842 joining today
                </span>
              </div>
            </div>

            {/* Quick statement */}
            <p className="text-xs text-slate-400 leading-relaxed pt-3 border-t border-white/5 flex items-center gap-2">
              <span className="text-indigo-400">★</span> Fully secure, encrypted conversations, no ad tracking, user first.
            </p>
          </div>

          {/* Secondary Overlapping Notification Card */}
          <div className="w-[280px] bg-slate-900/60 backdrop-blur-2xl border border-white/5 rounded-xl p-4 shadow-xl absolute -bottom-6 -right-6 z-35 animate-float-delayed flex items-center gap-3">
            <div className="size-8 rounded-lg bg-pink-500/10 flex-center text-pink-400 border border-pink-500/20 shrink-0">
              <Users className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-xs text-white truncate">Trending Community</h4>
              <p className="text-[10px] text-slate-400 truncate">#design-spells is blowing up! 🔥</p>
            </div>
            <div className="size-2 rounded-full bg-pink-400 animate-ping shrink-0" />
          </div>
        </div>

        {/* Brand Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Saga Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
          </div>
        </div>
      </section>

      {/* Right Column - Beautiful Centered Authentication Form */}
      <section className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12 relative z-10 overflow-y-auto">
        {/* Mobile Header Banner (Hidden on desktop) */}
        <div className="lg:hidden flex items-center gap-2.5 mb-8 select-none">
          <div className="flex-center size-9 rounded-lg bg-linear-to-tr from-indigo-500 to-purple-500 shadow-lg">
            <Sparkles className="size-4 text-white" />
          </div>
          <h2 className="font-extrabold text-lg tracking-tight text-white">Space</h2>
        </div>

        <div className="w-full max-w-[420px] transition-all duration-300">
          <SignupForm />
        </div>
      </section>
    </main>
  );
}
