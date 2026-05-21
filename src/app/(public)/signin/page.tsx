'use client';

import SigninForm from './partials/signin-form';
import { Sparkles, Heart, MessageSquare, Share2, Users } from 'lucide-react';

export default function Signin() {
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
          {/* Main Social Mock Card */}
          <div className="w-full max-w-[360px] bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl relative z-20 animate-float">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
            
            {/* User Info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-gradient-to-tr from-indigo-400 to-purple-500 flex items-center justify-center font-bold text-white text-sm shadow-md">
                JD
              </div>
              <div>
                <h3 className="font-semibold text-sm text-white flex items-center gap-1">
                  Jonathan Doe
                  <span className="inline-block size-3 rounded-full bg-indigo-400 border-2 border-slate-950" title="Online" />
                </h3>
                <p className="text-xs text-slate-400">@jondoe</p>
              </div>
              <span className="ml-auto text-[10px] bg-white/10 text-white/70 px-2 py-0.5 rounded-full font-medium">
                Creator
              </span>
            </div>

            {/* Post Content */}
            <p className="text-sm text-slate-200 leading-relaxed mb-4">
              Designing the future of human connection. One clean, glassmorphic layout at a time. ✨ Join us and find your digital home.
            </p>

            {/* Tags */}
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-2.5 py-0.5 rounded-full font-medium border border-indigo-500/10">#space</span>
              <span className="text-[10px] text-purple-300 bg-purple-500/10 px-2.5 py-0.5 rounded-full font-medium border border-purple-500/10">#uxdesign</span>
            </div>

            {/* Interaction Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-white/5 text-slate-400 text-xs">
              <button className="flex items-center gap-1.5 hover:text-pink-400 transition-colors group">
                <Heart className="size-4 group-hover:scale-110 transition-transform text-pink-500/80 fill-pink-500/10" />
                <span className="font-semibold text-slate-300">1.2k</span>
              </button>
              <button className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors group">
                <MessageSquare className="size-4 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-slate-300">84</span>
              </button>
              <button className="flex items-center gap-1.5 hover:text-teal-400 transition-colors group">
                <Share2 className="size-4 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-slate-300">19</span>
              </button>
            </div>
          </div>

          {/* Secondary Overlapping Notification Card */}
          <div className="w-[280px] bg-slate-900/60 backdrop-blur-2xl border border-white/5 rounded-xl p-4 shadow-xl absolute -bottom-6 -left-6 z-30 animate-float-delayed flex items-center gap-3">
            <div className="size-8 rounded-lg bg-indigo-500/10 flex-center text-indigo-400 border border-indigo-500/20 shrink-0">
              <Users className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-xs text-white truncate">New Community Member</h4>
              <p className="text-[10px] text-slate-400 truncate">Sarah Carter just joined the conversation</p>
            </div>
            <div className="size-2 rounded-full bg-indigo-400 animate-ping shrink-0" />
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
          <SigninForm />
        </div>
      </section>
    </main>
  );
}
