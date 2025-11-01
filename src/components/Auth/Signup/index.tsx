"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import useSWRMutation from "swr/mutation";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import Verify from "../Verify";
import axios from "axios";

async function registerFetcher(url: string, { arg }: { arg: any }) {
  return await axios.post(url, arg);
}

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [openVerify, setOpenVerify] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { trigger, isMutating, error } = useSWRMutation(
    "/api/auth/register",
    registerFetcher
  );

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.password) newErrors.password = "Password is required";
    else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(
        formData.password
      )
    )
      newErrors.password =
        "Password must have uppercase, lowercase, number, special char, min 8 chars";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await trigger(formData);
      console.log("✅ Register success:", res);
      setOpenVerify(true);
    } catch (err) {
      console.error("❌ Register failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => router.back()}
          className="hover-lift press focus-glow ring-0 mb-6 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>

        {openVerify ? (
          <Verify email={formData.email} />
        ) : (
          <div className="rounded-2xl p-6 transition-all bg-black/30 border border-white/10 backdrop-blur-sm space-y-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-white mb-4 pixel-font">
                Register
              </h1>
              <p className="text-xl text-white/80 mb-8">Sign up with</p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Your Name</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    className="input-neo focus-glow ring-0 text-lg w-full"
                  />
                  {errors.firstName && (
                    <p className="text-red-400 text-sm">{errors.firstName}</p>
                  )}
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="input-neo focus-glow ring-0 text-lg w-full"
                  />
                  {errors.lastName && (
                    <p className="text-red-400 text-sm">{errors.lastName}</p>
                  )}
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
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="input-neo focus-glow ring-0 text-lg w-full"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm">{errors.email}</p>
                  )}
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Password"
                      className="input-neo focus-glow ring-0 text-lg w-full pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3 text-white/70 hover:text-cyan-400"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-400 text-sm">{errors.password}</p>
                  )}
                  <p className="text-sm text-white/60 mt-2">
                    Minimum 8 characters, include uppercase, lowercase, number &
                    symbol
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isMutating}
                className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-8 py-4 text-base w-full pixel-button group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isMutating ? (
                  <span>LOADING...</span>
                ) : (
                  <>
                    <span>REGISTER</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {error && (
                <p className="text-red-400 text-sm text-center">
                  {(error as any)?.message || "Registration failed"}
                </p>
              )}
            </form>

            <div className="text-center">
              <p className="text-white/70">
                Already have an account?{" "}
                <button
                  onClick={() => router.push("/login")}
                  className="hover-lift press focus-glow ring-0 text-cyan-400 hover:text-cyan-300 font-medium underline"
                >
                  Login here
                </button>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
