import { Logo } from "@/components/Header/Logo";
import Link from "next/link";
import React from "react";

const Signin = () => {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <button className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-arrow-left w-5 h-5"
          >
            <path d="m12 19-7-7 7-7"></path>
            <path d="M19 12H5"></path>
          </svg>
          <span className="font-medium">Back</span>
        </button>
        <div className="rounded-2xl p-6 transition-all bg-black/30 border border-white/10 backdrop-blur-sm space-y-8">
          <div className="mb-2 space-y-2 text-center">
            <h1 className="text-4xl font-bold text-white pixel-font">Login</h1>
            <p className="text-white/70 text-sm">
              Secure sign in to access your orders, points, and saved searches.
            </p>
          </div>

          <div className="mb-2">
            <button className="hover-lift press focus-glow ring-0 text-white/70 hover:text-cyan-400 underline text-sm">
              Forgot your password?
            </button>
          </div>

          <form className="space-y-6">
            <div>
              <input
                type="email"
                placeholder="Email"
                className="input-neo focus-glow ring-0 text-lg"
                required
                defaultValue=""
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                className="input-neo focus-glow ring-0 text-lg"
                required
                defaultValue=""
              />
            </div>

            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="keepLoggedIn"
                className="hover-lift focus-glow ring-0 w-5 h-5 mt-1 text-cyan-500 border-2 border-white/30 rounded"
                defaultChecked
              />
              <label
                htmlFor="keepLoggedIn"
                className="text-white/80 leading-relaxed"
              >
                Keep me logged in - applies to all login options below.{" "}
                <button
                  type="button"
                  className="hover-lift press focus-glow ring-0 text-white/80 underline hover:text-cyan-400"
                >
                  More info
                </button>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-8 py-4 text-base w-full pixel-button space-x-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>EMAIL LOGIN</span>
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
                className="lucide lucide-arrow-right w-5 h-5 group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </form>

          {/* <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <button className="hover-lift press focus-glow ring-0 flex items-center justify-center py-4 px-4 border-2 border-white/20 rounded-xl hover:border-cyan-400/40 transition-all hover:shadow-md bg-white/5">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">G</span>
                </div>
              </button>

              <button className="hover-lift press focus-glow ring-0 flex items-center justify-center py-4 px-4 border-2 border-white/20 rounded-xl hover:border-cyan-400/40 transition-all hover:shadow-md bg-white/5">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🍎</span>
                </div>
              </button>

              <button className="hover-lift press focus-glow ring-0 flex items-center justify-center py-4 px-4 border-2 border-white/20 rounded-xl hover:border-cyan-400/40 transition-all hover:shadow-md bg-white/5">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">f</span>
                </div>
              </button>
            </div>
          </div> */}

          <div className="text-sm text-white/60 text-center">
            By clicking 'Log In' you agree to our website{" "}
            <button className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400">
              KicksClub Terms &amp; Conditions
            </button>
            ,{" "}
            <button className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400">
              Kicks Privacy Notice
            </button>{" "}
            and{" "}
            <button className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400">
              Terms &amp; Conditions
            </button>
            .
          </div>

          <div className="text-center">
            <p className="text-white/70">
              Don't have an account?{" "}
              <button className="hover-lift press focus-glow ring-0 text-cyan-400 hover:text-cyan-300 font-medium underline">
                Register here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;
