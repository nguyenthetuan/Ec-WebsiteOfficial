"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <button className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>

        <div className="rounded-2xl p-6 transition-all bg-black/30 border border-white/10 backdrop-blur-sm space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4 pixel-font">
              Register
            </h1>
            <p className="text-xl text-white/80 mb-8">Sign up with</p>
          </div>

          <form className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Your Name</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="input-neo focus-glow ring-0 text-lg"
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="input-neo focus-glow ring-0 text-lg"
                  required
                />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4">
                Login Details
              </h3>
              <div className="space-y-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="input-neo focus-glow ring-0 text-lg"
                  required
                />
                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="input-neo focus-glow ring-0 text-lg"
                    required
                  />
                  <p className="text-sm text-white/60 mt-2">
                    Minimum 8 characters with at least one uppercase, one
                    lowercase, one special character and a number
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  className="hover-lift focus-glow ring-0 w-5 h-5 mt-1 text-cyan-500 border-2 border-white/30 rounded"
                  required
                />
                <span className="text-white/80 leading-relaxed">
                  By clicking 'Log In' you agree to our website{" "}
                  <button
                    type="button"
                    className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400"
                  >
                    KicksClub Terms & Conditions
                  </button>
                  ,{" "}
                  <button
                    type="button"
                    className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400"
                  >
                    Kicks Privacy Notice
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400"
                  >
                    Terms & Conditions
                  </button>
                  .
                </span>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="keepLoggedIn"
                  className="hover-lift focus-glow ring-0 w-5 h-5 mt-1 text-cyan-500 border-2 border-white/30 rounded"
                />
                <span className="text-white/80 leading-relaxed">
                  Keep me logged in - applies to all log in options below.{" "}
                  <button
                    type="button"
                    className="hover-lift press focus-glow ring-0 text-white underline hover:text-cyan-400"
                  >
                    More info
                  </button>
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-8 py-4 text-base w-full pixel-button group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>REGISTER</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="text-center">
            <p className="text-white/70">
              Already have an account?{" "}
              <button className="hover-lift press focus-glow ring-0 text-cyan-400 hover:text-cyan-300 font-medium underline">
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
