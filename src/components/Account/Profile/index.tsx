"use client";

import { useState, useEffect } from "react";
import { Globe, ShieldCheck, Smartphone, Bell } from "lucide-react";
import ShippingAddressList from "./ShippingAddressList";
import useSWR from "swr";
import axios from "axios";
import Loading from "@/components/UI/Loading";
import { useRouter } from "next/navigation";
const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);

export default function Profile() {
  const { data, isLoading, mutate } = useSWR("/api/account/profile", fetcher);
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  useEffect(() => {
    if (data) {
      setProfile({
        firstName: data.FirstName || "",
        lastName: data.LastName || "",
        email: data.Email || "",
        phone: data.PhoneNumber || "",
      });
    }
  }, [data]);

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSecurityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSecurity({ ...security, [e.target.name]: e.target.value });
  };

  const validateProfile = () => {
    if (!profile.firstName.trim()) return "First name is required.";
    if (!profile.email.match(/^\S+@\S+\.\S+$/)) return "Invalid email format.";
    if (!profile.phone.match(/^[0-9+\-() ]+$/)) return "Invalid phone number.";
    return "";
  };

  const validateSecurity = () => {
    if (!security.currentPassword) return "Current password is required.";
    if (security.newPassword.length < 6)
      return "New password must be at least 6 characters.";
    if (security.newPassword !== security.confirmPassword)
      return "New password and confirmation do not match.";
    return "";
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // const error = validateProfile();
    // if (error) return setErrorMsg(error);

    try {
      setLoading(true);
      setErrorMsg(null);
      setSuccessMsg(null);
      await axios.put(
        `/api/account/profile/update-profile?firstName=${profile.firstName}&lastName=${profile.lastName}&email=${profile.email}&phone=${profile.phone}`,
        profile
      );
      setSuccessMsg("Profile updated successfully!");
      mutate();
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleSecuritySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateSecurity();
    // if (error) return setErrorMsg(error);

    try {
      setErrorMsg(null);
      setSuccessMsg(null);
      await axios.post("/api/account/change-password", {
        currentPassword: security.currentPassword,
        newPassword: security.newPassword,
      });
      setSuccessMsg("Password updated successfully!");
      setSecurity({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err: any) {
      // setErrorMsg(err.response?.data?.message || "Failed to change password.");
    } finally {
    }
  };

  const goToSelectAuthenticationMethod = () => {
    router.push("/account/profile/method");
  };

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-bold pixel-font text-white">
            My Account
          </h1>
          <p className="text-white/70">
            Update your profile, manage security, and share feedback with the
            Pakku team.
          </p>
        </div>
        <div className="rounded-2xl border px-4 py-2 text-sm border-cyan-400/30 bg-cyan-500/10 text-cyan-100">
          <span className="font-semibold">Pakku Points:</span> 0 pt
        </div>
      </div>

      <ShippingAddressList />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile Form */}
        <form
          onSubmit={handleProfileSubmit}
          className="space-y-4 rounded-2xl border p-6 border-white/10 bg-white/5"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold pixel-font text-white">Profile</h2>
            <Globe className="h-5 w-5 text-cyan-300" />
          </div>
          {isLoading ? (
            <div className="flex justify-center items-center pt-20">
              <Loading />
            </div>
          ) : (
            <>
              {successMsg && (
                <p className="text-green-400 text-sm">{successMsg}</p>
              )}
              {errorMsg && <p className="text-red-400 text-sm">{errorMsg}</p>}

              <label className="block text-sm text-white/60">
                First Name
                <input
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleProfileChange}
                  type="text"
                  className="mt-1 w-full rounded-lg border px-4 py-2 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                />
              </label>

              <label className="block text-sm text-white/60">
                Lastss Name
                <input
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleProfileChange}
                  type="text"
                  className="mt-1 w-full rounded-lg border px-4 py-2 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                />
              </label>

              <label className="block text-sm text-white/60">
                Email
                <input
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  type="email"
                  disabled
                  className="mt-1 w-full rounded-lg border px-4 py-2 
             border-white/20 bg-black/30 text-white/40 
             backdrop-blur-sm cursor-not-allowed"
                />
              </label>

              <label className="block text-sm text-white/60">
                Phone
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  disabled
                  type="tel"
                  className="mt-1 w-full rounded-lg border px-4 py-2 
             border-white/20 bg-black/30 text-white/40 
             backdrop-blur-sm cursor-not-allowed"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-500 text-black font-bold py-3 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-60"
              >
                {loading ? <Loading height={22} /> : "Save changes"}
              </button>
            </>
          )}
        </form>

        {/* Security Form */}
        <form
          onSubmit={handleSecuritySubmit}
          className="space-y-4 rounded-2xl border p-6 border-white/10 bg-white/5"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold pixel-font text-white">
              Security & Alerts
            </h2>
            <ShieldCheck className="h-5 w-5 text-cyan-300" />
          </div>
          {/* <>
            <label className="block text-sm text-white/60">
              Current password
              <input
                name="currentPassword"
                value={security.currentPassword}
                onChange={handleSecurityChange}
                type="password"
                className="mt-1 w-full rounded-lg border px-4 py-2 border-white/20 bg-black/40 text-white focus:border-cyan-400"
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm text-white/60">
                New password
                <input
                  name="newPassword"
                  value={security.newPassword}
                  onChange={handleSecurityChange}
                  type="password"
                  className="mt-1 w-full rounded-lg border px-4 py-2 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                />
              </label>
              <label className="block text-sm text-white/60">
                Confirm new password
                <input
                  name="confirmPassword"
                  value={security.confirmPassword}
                  onChange={handleSecurityChange}
                  type="password"
                  className="mt-1 w-full rounded-lg border px-4 py-2 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                />
              </label>
            </div>
          </> */}
          <button
            disabled={loading}
            className="w-full font-bold py-3 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors disabled:opacity-60"
            onClick={goToSelectAuthenticationMethod}
          >
            {"Chang password"}
          </button>
          <div className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm border-white/15 bg-white/5 text-white/70">
            <div className="flex items-center gap-3">
              <Smartphone className="h-4 w-4 text-cyan-300" />
              <div>
                <p className="font-semibold text-white">
                  Two-factor authentication
                </p>
                <p className="text-xs text-white/50">
                  SMS code required on each login.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-full px-4 py-2 text-xs font-semibold bg-cyan-500 text-white"
            >
              ON
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm text-white/60">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-white/20 bg-black/40"
            />
            <Bell className="h-4 w-4 text-cyan-300" />
            <span>Receive shipment notifications</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full font-bold py-3 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors disabled:opacity-60"
          >
            {"Save security settings"}
          </button>
        </form>
      </div>
    </div>
  );
}
