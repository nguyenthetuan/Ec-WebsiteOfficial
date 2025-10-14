"use client";
import React, { useState } from "react";

const Profile = () => {
  const [language, setLanguage] = useState("Japanese");
  const [twoFactor, setTwoFactor] = useState(true);
  const [receiveNotifications, setReceiveNotifications] = useState(true);
  const [rating, setRating] = useState("5 ★");

  return (
    <div className="text-white space-y-8 p-6">
      <p className="text-xl font-bold text-white pixel-font">My Account</p>
      <div className="justify-between flex">
        <span>
          Update your profile, manage security, and share feedback with the
          Pakku team.
        </span>
        <button>Pakku Points: 0 pt</button>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Profile Info */}
        <div className="bg-[#0e1d45] p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Profile</h2>
          <p className="text-sm text-gray-400 mb-6">
            Update your profile, manage security, and share feedback with the
            Pakku team.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Name</label>
              <input
                type="text"
                defaultValue="Demo User"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                defaultValue="demo@pakku.test"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">
                Phone (for delivery updates)
              </label>
              <input
                type="text"
                defaultValue="+1 202-555-0123"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Display language</label>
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
            <button className="bg-cyan-500 hover:bg-cyan-600 text-black font-medium px-4 py-2 rounded-lg mt-2">
              Save changes
            </button>
          </div>
        </div>

        {/* Security & Alerts */}
        <div className="bg-[#0e1d45] p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Security & Alerts</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Current password</label>
              <input
                type="password"
                className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">New password</label>
                <input
                  type="password"
                  className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">
                  Confirm new password
                </label>
                <input
                  type="password"
                  className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>

            {/* Two-Factor */}
            <div className="bg-[#182b63] rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">Two-factor authentication</p>
                <p className="text-sm text-gray-400">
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
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={receiveNotifications}
                onChange={() => setReceiveNotifications(!receiveNotifications)}
                className="form-checkbox accent-cyan-500"
              />
              <span>Receive shipment notifications</span>
            </label>

            <button className="bg-cyan-500 hover:bg-cyan-600 text-black font-medium px-4 py-2 rounded-lg">
              Save security settings
            </button>
          </div>
        </div>
      </div>

      {/* Share Experience Section */}
      <div className="bg-[#0e1d45] p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">
          Share your Pakku experience
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1">Order ID</label>
            <input
              type="text"
              defaultValue="ORD-123456"
              className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-sm mb-1">
              Product name (optional)
            </label>
            <input
              type="text"
              className="w-full bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1">Rating</label>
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
          <div>
            <label className="block text-sm mb-1">Comment</label>
            <textarea
              placeholder="Share your experience with other Pakku shoppers..."
              className="w-full h-[80px] bg-[#182b63] border border-[#2d4177] rounded-lg px-3 py-2 text-white"
            ></textarea>
          </div>
        </div>

        <button className="bg-cyan-500 hover:bg-cyan-600 text-black font-medium px-6 py-2 rounded-lg">
          Submit review
        </button>

        {/* Example Reviews */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[#182b63] p-4 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">
              ORD-482913 • 2025-08-12
            </p>
            <p className="font-semibold">Panasonic LUMIX DC-FZ85D-K</p>
            <p className="text-yellow-400 mb-1">★★★★★</p>
            <p className="text-sm text-gray-300">
              Great packaging and super-fast shipping!
            </p>
          </div>
          <div className="bg-[#182b63] p-4 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">
              ORD-371552 • 2025-07-03
            </p>
            <p className="font-semibold">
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
