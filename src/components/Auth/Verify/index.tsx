"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import useSWRMutation from "swr/mutation";
import { Smartphone, ShieldCheck } from "lucide-react";
import SuccessfulRegistered from "./SuccessfulRegistered";

async function verifyFetcher(url: string, { arg }: { arg: any }) {
  return await axios.post(url, arg);
}

async function resendFetcher(url: string, { arg }: { arg: any }) {
  return await axios.post(url, arg);
}

const COOLDOWN_SECONDS = 60;

const Verify = ({ email }: { email: string }) => {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [successVerify, setSuccessVerify] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const {
    trigger: verifyTrigger,
    isMutating: verifying,
    error,
  } = useSWRMutation("/api/auth/verify", verifyFetcher);
  const { trigger: resendTrigger, isMutating: resending } = useSWRMutation(
    "/api/auth/resend-code",
    resendFetcher
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 6) setCode(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (code.length !== 6) {
      setMessage("⚠️ Please enter a valid 6-digit code");
      return;
    }

    try {
      await verifyTrigger({ email, code });
      setSuccessVerify(true);
    } catch (err) {
      setMessage("Invalid or expired code");
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;

    try {
      await resendTrigger({ email });
      setMessage("✅ A new verification code has been sent to your email");

      const expireAt = Date.now() + COOLDOWN_SECONDS * 1000;
      localStorage.setItem("resend_expire_at", expireAt.toString());
      setCooldown(COOLDOWN_SECONDS);
    } catch (err) {
      setMessage("❌ Failed to resend verification code");
    }
  };

  useEffect(() => {
    const stored = localStorage.getItem("resend_expire_at");
    if (stored) {
      const remaining = Math.ceil((Number(stored) - Date.now()) / 1000);
      if (remaining > 0) setCooldown(remaining);
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          localStorage.removeItem("resend_expire_at");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  return (
    <>
      {successVerify ? (
        <SuccessfulRegistered />
      ) : (
        <div className="rounded-2xl p-6 transition-all bg-black/30 border border-white/10 backdrop-blur-sm space-y-8">
          <div className="mb-2 space-y-2 text-center">
            <h1 className="text-4xl font-bold text-white pixel-font">
              Two-Factor Verification
            </h1>
            <p className="text-white/70 text-sm">
              Enter the 6-digit code from your authenticator or SMS.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-4 text-white/80">
              <div className="flex items-start space-x-3">
                <p className="text-sm leading-relaxed">
                  We just sent a one-time code to your authenticator app and to
                  <span className="text-cyan-300 ml-1">{email}</span>. Enter it
                  below to finish signing in.
                </p>
              </div>
            </div>

            <input
              type="text"
              maxLength={6}
              inputMode="numeric"
              pattern="\d{6}"
              className={`input-neo focus-glow ring-0 text-center text-2xl tracking-widest ${
                code.length === 6 ? "border-green-500/40" : "border-red-500/40"
              }`}
              placeholder="••••••"
              aria-label="Two factor authentication code"
              required
              value={code}
              onChange={handleChange}
            />

            <div className="flex items-center justify-between text-sm text-white/70">
              <button
                type="button"
                onClick={handleResend}
                disabled={resending || verifying || cooldown > 0}
                className="hover:text-cyan-300 underline disabled:opacity-50"
              >
                {resending
                  ? "Sending..."
                  : cooldown > 0
                  ? `Resend in ${cooldown}s`
                  : "Resend code"}
              </button>
            </div>

            <button
              type="submit"
              disabled={verifying}
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-8 py-4 text-base w-full pixel-button space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {verifying ? (
                <span className="animate-pulse">Verifying...</span>
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5" />
                  <span>Verify &amp; Continue</span>
                </>
              )}
            </button>

            {message && (
              <p
                className={`text-center text-sm ${
                  message.startsWith("✅")
                    ? "text-green-400"
                    : message.startsWith("⚠️")
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                {message}
              </p>
            )}
          </form>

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
      )}
    </>
  );
};

export default Verify;
