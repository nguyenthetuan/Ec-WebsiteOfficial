"use client";

import { loginUser } from "@/lib/store/authSlice";
import { fetchCart } from "@/lib/store/cartSlice";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ModalForgotPassword } from "../ForgotPassword";
import Alert from "@/components/UI/Alert";

const Signin = () => {
  const dispatch = useDispatch<any>();
  const router = useRouter();
  const [showAlert, setShowAlert] = useState(false);
  const [open, setOpen] = useState(false);
  const { loading, error } = useSelector((state: any) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));

    if (result.meta.requestStatus === "fulfilled") {
      await dispatch(fetchCart())
        .unwrap()
        .then(() => router.push("/"));
    }
  };

  const openForgotPassword = () => {
    setOpen(true);
  };

  const closeForgotPassword = () => {
    setOpen(false);
  };

  return (
    <div>
      <div className="fixed top-20 right-6">
        {showAlert && (
          <Alert
            severity="info"
            title={"Success"}
            autoHideDuration={6000}
            onClose={() => setShowAlert(false)}
          >
            Forgot password success
          </Alert>
        )}
      </div>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <button
            type="button"
            onClick={() => router.back()}
            className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors"
          >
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
              className="lucide lucide-arrow-left w-5 h-5"
            >
              <path d="m12 19-7-7 7-7"></path>
              <path d="M19 12H5"></path>
            </svg>
            <span className="font-medium">Back</span>
          </button>

          <div className="rounded-2xl p-6 transition-all bg-black/30 border border-white/10 backdrop-blur-sm space-y-8">
            <div className="mb-2 space-y-2 text-center">
              <h1 className="text-4xl font-bold text-white pixel-font">
                Login
              </h1>
              <p className="text-white/70 text-sm">
                Secure sign in to access your orders, points, and saved
                searches.
              </p>
            </div>

            <div className="mb-2">
              <button
                onClick={openForgotPassword}
                className="hover-lift press focus-glow ring-0 text-white/70 hover:text-cyan-400 underline text-sm"
              >
                Forgot your password?
              </button>
            </div>

            {/* ✅ Updated form with state bindings */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="input-neo focus-glow ring-0 text-lg w-full"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Password"
                  className="input-neo focus-glow ring-0 text-lg w-full"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
                disabled={loading}
                className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-8 py-4 text-base w-full pixel-button space-x-2 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span>Loading...</span>
                ) : (
                  <>
                    <span>EMAIL LOGIN</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}
            </form>

            <div className="text-center">
              <p className="text-white/70">
                Don&apos;t have an account?{" "}
                <button
                  onClick={() => router.push("/auth/register")}
                  className="hover-lift press focus-glow ring-0 text-cyan-400 hover:text-cyan-300 font-medium underline"
                >
                  Register here
                </button>
              </p>
            </div>
          </div>
        </div>
        <ModalForgotPassword
          isOpen={open}
          onClose={closeForgotPassword}
          onShowAlert={() => setShowAlert(true)}
        />
      </div>
    </div>
  );
};

export default Signin;
