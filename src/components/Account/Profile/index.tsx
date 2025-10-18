"use client";
import React, { useState } from "react";

const Profile = () => {
  const [language, setLanguage] = useState("Japanese");
  const [twoFactor, setTwoFactor] = useState(true);
  const [receiveNotifications, setReceiveNotifications] = useState(true);
  const [rating, setRating] = useState("5 ★");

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

      {/* Shipping Address */}
      <form className="space-y-4 rounded-2xl border p-6 border-white/10 bg-white/5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold pixel-font text-white">
            Shipping Address
          </h2>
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
            className="lucide lucide-map-pin h-5 w-5 text-cyan-300"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        </div>
        <p className="text-sm text-white/60">
          This address will be used automatically for warehouse consolidation
          shipments
        </p>

        <label className="block text-sm text-white/60">
          Address Line 1 *
          <input
            type="text"
            className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
            placeholder="123 Main St"
            required
            defaultValue="123"
          />
        </label>

        <label className="block text-sm text-white/60">
          Address Line 2
          <input
            type="text"
            className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
            placeholder="Apt 4B"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm text-white/60">
            City *
            <input
              type="text"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              placeholder="Los Angeles"
              required
              defaultValue="123"
            />
          </label>
          <label className="block text-sm text-white/60">
            State / Province
            <input
              type="text"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              placeholder="CA"
              defaultValue="123"
            />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm text-white/60">
            Postal Code *
            <input
              type="text"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              placeholder="90001"
              required
              defaultValue="123"
            />
          </label>
          <label className="block text-sm text-white/60">
            Country *
            <input
              type="text"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              placeholder="US"
              required
              maxLength={2}
              defaultValue="123"
            />
          </label>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm w-full"
          type="submit"
        >
          Save shipping address
        </button>
      </form>

      {/* Profile + Security Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Profile Form */}
        <form className="space-y-4 rounded-2xl border p-6 border-white/10 bg-white/5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold pixel-font text-white">Profile</h2>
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
              className="lucide lucide-globe h-5 w-5 text-cyan-300"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
              <path d="M2 12h20"></path>
            </svg>
          </div>

          <label className="block text-sm text-white/60">
            Name
            <input
              type="text"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              defaultValue="Demo User"
            />
          </label>

          <label className="block text-sm text-white/60">
            Email
            <input
              type="email"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              defaultValue="demo@pakku.test"
            />
          </label>

          <label className="block text-sm text-white/60">
            Phone (for delivery updates)
            <input
              type="tel"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              defaultValue="+1 202-555-0123"
            />
          </label>

          <label className="block text-sm text-white/60">
            Display language
            <select className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400">
              <option value="ja">Japanese</option>
              <option value="en">English</option>
            </select>
          </label>

          <button
            className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm w-full"
            type="submit"
          >
            Save changes
          </button>
        </form>

        {/* Security Form */}
        <form className="space-y-4 rounded-2xl border p-6 border-white/10 bg-white/5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold pixel-font text-white">
              Security & Alerts
            </h2>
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
              className="lucide lucide-shield-check h-5 w-5 text-cyan-300"
            >
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
              <path d="m9 12 2 2 4-4"></path>
            </svg>
          </div>

          <label className="block text-sm text-white/60">
            Current password
            <input
              type="password"
              className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm text-white/60">
              New password
              <input
                type="password"
                className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              />
            </label>
            <label className="block text-sm text-white/60">
              Confirm new password
              <input
                type="password"
                className="mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none border-white/20 bg-black/40 text-white focus:border-cyan-400"
              />
            </label>
          </div>

          <div className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm border-white/15 bg-white/5 text-white/70">
            <div className="flex items-center gap-3">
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
                className="lucide lucide-smartphone h-4 w-4 text-cyan-300"
              >
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
                <path d="M12 18h.01"></path>
              </svg>
              <div>
                <p className="font-semibold text-white">
                  Two-factor authentication
                </p>
                <p className="text-xs text-white/50">
                  Pakku Authenticator app or SMS code required on each login.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-full px-4 py-2 text-xs font-semibold transition-colors bg-cyan-500 text-white"
            >
              ON
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm text-white/60">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-white/20 bg-black/40"
              defaultChecked
            />
            <span>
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
                className="lucide lucide-bell mr-2 inline h-4 w-4 text-cyan-300"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
              Receive shipment notifications
            </span>
          </label>

          <button
            className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-cyan-400/40 px-6 py-3 text-sm w-full"
            type="submit"
          >
            Save security settings
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
