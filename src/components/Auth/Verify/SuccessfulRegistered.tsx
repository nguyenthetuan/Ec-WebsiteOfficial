"use client";

import { useRouter } from "next/navigation";

const SuccessfulRegistered = () => {
  const router = useRouter();

  return (
    <div className="rounded-2xl p-8 transition-all bg-black/30 border border-white/10 backdrop-blur-sm text-center space-y-8">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-check-circle w-24 h-24 text-green-400 mx-auto mb-6 animate-bounce"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="m9 11 3 3L22 4" />
      </svg>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Account Created Successfully!
        </h1>
        <p className="text-white/70 text-base max-w-md mx-auto">
          Your account has been registered successfully. You can now log in to
          access your dashboard.
        </p>
      </div>

      <button
        onClick={() => router.push("/auth/signin")}
        className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-8 py-4 text-base w-full sm:w-auto pixel-button"
      >
        Go to Sign in
      </button>
    </div>
  );
};

export default SuccessfulRegistered;
