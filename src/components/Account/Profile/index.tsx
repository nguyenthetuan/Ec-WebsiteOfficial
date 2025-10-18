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
        <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100">
          <span className="font-semibold">Pakku Points:</span> 0 pt
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Profile Info */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold text-white pixel-font">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white/60">Name</label>
              <input
                type="text"
                defaultValue="Demo User"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60">Email</label>
              <input
                type="email"
                defaultValue="demo@pakku.test"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60">
                Phone (for delivery updates)
              </label>
              <input
                type="text"
                defaultValue="+1 202-555-0123"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60">
                Display language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
              >
                <option>English</option>
                <option>Japanese</option>
                <option>Vietnamese</option>
              </select>
            </div>
            <button
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm w-full"
              type="submit"
            >
              Save changes
            </button>
          </div>
        </div>

        {/* Security & Alerts */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold text-white pixel-font">
            Security & Alerts
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-white/60">
                Current password
              </label>
              <input
                type="password"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/60">
                  New password
                </label>
                <input
                  type="password"
                  className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-white/60">
                  Confirm new password
                </label>
                <input
                  type="password"
                  className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>

            {/* Two-Factor */}
            <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/70">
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
                className="lucide lucide-smartphone h-4 w-4 text-cyan-300"
              >
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
                <path d="M12 18h.01"></path>
              </svg>
              <div className="ml-2">
                <p className="font-semibold text-white">
                  Two-factor authentication
                </p>
                <p className="text-xs text-white/50">
                  Pakku Authenticator app or SMS code required on each login.
                </p>
              </div>
              <button
                onClick={() => setTwoFactor(!twoFactor)}
                className={`px-4 py-1 rounded-full font-semibold ${
                  twoFactor ? "bg-cyan-500 text-black" : "bg-gray-500"
                }`}
              >
                {twoFactor ? "ON" : "OFF"}
              </button>
            </div>

            {/* Shipment Notifications */}
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/20 bg-black/40"
                checked={receiveNotifications}
              ></input>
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
                className="lucide lucide-bell mr-2 inline h-4 w-4 text-cyan-300"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
              </svg>
              <span>Receive shipment notifications</span>
            </label>

            <button
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-cyan-400/40 px-6 py-3 text-sm w-full"
              type="submit"
            >
              Save security settings
            </button>
          </div>
        </div>
      </div>
      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-bold text-white pixel-font">
          Share your Pakku experience
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-white/60">Order ID</label>
            <input
              type="text"
              defaultValue="ORD-123456"
              className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-white/60">
              Product name (optional)
            </label>
            <input
              type="text"
              className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mb-4"></div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-white/60">Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
            >
              <option>5 ★</option>
              <option>4 ★</option>
              <option>3 ★</option>
              <option>2 ★</option>
              <option>1 ★</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm text-white/60">Comment</label>
          <textarea
            placeholder="Share your experience with other Pakku shoppers..."
            className="w-full h-[80px] bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
          ></textarea>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-xl hover-lift w-full press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm md:col-span-2"
          type="submit"
        >
          Submit review
        </button>

        {/* Example Reviews */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[#182b63] p-4 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">
              ORD-482913 • 2025-08-12
            </p>
            <p className="mt-2 text-sm font-semibold text-white">
              Panasonic LUMIX DC-FZ85D-K
            </p>
            <p className="text-yellow-400 mb-1">★★★★★</p>
            <p className="text-sm text-gray-300">
              Great packaging and super-fast shipping!
            </p>
          </div>
          <div className="bg-[#182b63] p-4 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">
              ORD-371552 • 2025-07-03
            </p>
            <p className="mt-2 text-sm font-semibold text-white">
              Nintendo Switch OLED Splatoon Edition
            </p>
            <p className="text-yellow-400 mb-1">★★★★★</p>
            <p className="text-sm text-gray-300">
              Product arrived pristine. Customs took an extra day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
