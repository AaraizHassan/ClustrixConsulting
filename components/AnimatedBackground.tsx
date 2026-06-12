"use client";

export default function AnimatedBackground() {
  return (
    <>
      {/* Professional background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-light-bg dark:bg-dark-bg" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 grid-bg opacity-40 dark:opacity-30" />

        {/* Subtle accent gradients - much more muted */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-950 dark:to-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10" />

        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10" />
      </div>
    </>
  );
}
