"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import AccountDropdown from "./AccountDropdown";
import axios from "axios";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchType, setShowSearchType] = useState(false);
  const [searchType, setSearchType] = useState("word");

  const cart = useSelector((state: RootState) => state.cart);
  const router = useRouter();
  const userState = useSelector((state: any) => state.auth);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const email = userState?.email;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    switch (searchType) {
      case "word":
      case "url": {
        const formData = new FormData();
        formData.append("UserId", "1");
        formData.append("SearchType", searchType);
        formData.append("SearchTerm", searchQuery);
        try {
          await axios.post("/api/account/history/create", formData);
        } catch (err) {
          console.error("Failed to create search history:", err);
        }

        router.push(`/search?nameSearch=${encodeURIComponent(searchQuery)}`);
        break;
      }
      default:
        break;
    }
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    console.log("User state in Header: ", userState);
  }, [userState]);

  const handleSeach = (type) => {
    switch (type) {
      case "word":
        setSearchType("word");
        setShowSearchType(false);
        router.push(`/search`);
        break;
      case "photo":
        setSearchType("photo");
        setShowSearchType(false);
        router.push(`/search/photo`);
        break;
      case "category":
        setSearchType("category");
        setShowSearchType(false);
        router.push(`/search/categories`);
        break;
      case "url":
        setSearchType("url");
        setShowSearchType(false);
        break;
      default:
        break;
    }
  };

  return (
    <header className="bg-black/90 backdrop-blur-sm border-b border-cyan-500/30 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Section: Logo + Nav */}
          <div className="flex items-center space-x-8">
            <Link href="/">
              <button className="hover-lift press focus-glow ring-0 flex items-center space-x-3 transition-transform duration-200 hover:scale-105 cursor-pointer">
                <svg
                  viewBox="0 0 16 16"
                  className="w-8 h-8 text-pink-500"
                  fill="currentColor"
                >
                  <path d="M6 4h2v2H6V4zm2 2h2v2H8V6zm-2 2h2v2H6V8zm4-2h2v2h-2V6zm2 2h2v2h-2V8z"></path>
                  <path d="M4 8h2v2H4V8zm-2 2h2v2H2v-2z"></path>
                </svg>
                <h1 className="text-3xl font-bold font-orbitron neo-gradient pixel-font tracking-wider">
                  PAKKU
                </h1>
              </button>
            </Link>
            <nav className="hidden lg:flex space-x-6">
              <button className="font-orbitron hover-lift press focus-glow ring-0 text-white hover:text-cyan-400 font-medium transition-all duration-200 hover:scale-105 pixel-text relative group">
                🔥 New Arrivals
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-200 group-hover:w-full"></span>
              </button>
            </nav>
          </div>

          {/* Middle Section: Search */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8 items-center gap-4">
            <div className="w-full relative">
              <div className="relative flex items-stretch max-w-xl">
                <div className="relative">
                  <button
                    onClick={() => setShowSearchType(!showSearchType)}
                    type="button"
                    className="h-10 px-3 text-sm bg-white/10 border border-white/20 text-white/80 rounded-l-lg hover:bg-white/20 inline-flex items-center gap-2 whitespace-nowrap"
                    title="Change search type"
                  >
                    <span>📝</span>
                    <span>{searchType}</span>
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
                      className="lucide lucide-chevron-down w-4 h-4 text-white/60 transition-transform"
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  </button>
                  {showSearchType && (
                    <div className="absolute left-0 top-full mt-2 w-48 bg-black/90 border-cyan-500/30 border rounded-lg overflow-hidden z-50">
                      <button
                        onClick={() => handleSeach("word")}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                          searchType === "word"
                            ? "text-cyan-400"
                            : "text-white/80"
                        }`}
                      >
                        <span className="mr-2">📝</span>Word
                      </button>
                      <button
                        onClick={() => handleSeach("photo")}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                          searchType === "photo"
                            ? "text-cyan-400"
                            : "text-white/80"
                        }`}
                      >
                        <span className="mr-2">📸</span>Photo
                      </button>
                      <button
                        onClick={() => handleSeach("category")}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                          searchType === "category"
                            ? "text-cyan-400"
                            : "text-white/80"
                        }`}
                      >
                        <span className="mr-2">📂</span>Categories
                      </button>
                      <button
                        onClick={() => handleSeach("url")}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                          searchType === "url"
                            ? "text-cyan-400"
                            : "text-white/80"
                        }`}
                      >
                        <span className="mr-2">🔗</span>URL
                      </button>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="flex-1">
                  <div className="flex">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder='Enter keywords like "Pokemon cards", "Sony camera"...'
                      className="h-10 flex-1 px-4 bg-white/10 border-y border-r border-l-0 border-white/20 text-white text-sm placeholder-white/40 focus-glow ring-0 rounded-r-none"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 inline-flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 text-black rounded-r-lg hover:from-cyan-400 hover:to-blue-400 transition-all"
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
                        className="lucide lucide-search w-4 h-4"
                      >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right Section: Buttons */}
          <div className="flex items-center space-x-4">
            {/* Mobile search */}
            <button className="md:hidden hover-lift press focus-glow ring-0 p-2 hover:bg-white/10 rounded-lg transition-all duration-200">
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
                className="lucide lucide-search w-5 h-5 text-white/80"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
            </button>

            {/* Cart button */}
            <button
              onClick={() => router.push("/cart")}
              className="font-orbitron hidden items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm md:flex space-x-2 pixel-button relative overflow-hidden group"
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
                className="lucide lucide-shopping-cart w-4 h-4"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              <span className="font-medium">{cart.TotalItems}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
            </button>

            {/* For Business */}
            <div className="relative" ref={dropdownRef}>
              <button className="hover-lift press focus-glow ring-0 hidden md:flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-all duration-200">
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
                  className="lucide lucide-building w-5 h-5 text-white/80"
                >
                  <rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect>
                  <path d="M9 22v-4h6v4"></path>
                  <path d="M8 6h.01"></path>
                  <path d="M16 6h.01"></path>
                  <path d="M12 6h.01"></path>
                  <path d="M12 10h.01"></path>
                  <path d="M12 14h.01"></path>
                  <path d="M16 10h.01"></path>
                  <path d="M16 14h.01"></path>
                  <path d="M8 10h.01"></path>
                  <path d="M8 14h.01"></path>
                </svg>
                <span className="text-white/80 text-sm">For Business</span>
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
                  className="lucide lucide-chevron-down w-4 h-4 text-white/60 transition-transform"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </button>
            </div>

            {/* Auth buttons */}

            <div className="hidden md:flex items-center space-x-3">
              {email ? (
                <div className="relative">
                  <button
                    onClick={toggleDropdown}
                    ref={buttonRef}
                    className="hover-lift press focus-glow ring-0 hidden md:flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                  >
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
                      className="lucide lucide-user w-5 h-5 text-white/80"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span className="text-white/80 text-sm">{email}</span>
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
                      className={`lucide lucide-chevron-down w-4 h-4 text-white/60 transition-transform ${
                        showDropdown && "rotate-180"
                      }`}
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  </button>
                  {showDropdown && (
                    <div
                      ref={dropdownRef}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-0 mt-2"
                    >
                      <AccountDropdown />
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <button
                    onClick={() => router.push("/signin")}
                    className="hover-lift press focus-glow ring-0 text-white/80 hover:text-cyan-400 font-medium transition-all duration-200 px-4 py-2"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => router.push("/register")}
                    className="uppercase font-orbitron inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm pixel-button"
                  >
                    Register
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu */}
            <button
              onClick={toggleMenu}
              className="hover-lift press focus-glow ring-0 md:hidden p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
              aria-label="Toggle mobile menu"
            >
              {showMenu ? (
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
                  className="lucide lucide-x w-6 h-6 text-white/80"
                >
                  <path d="M18 6 6 18"></path>
                  <path d="m6 6 12 12"></path>
                </svg>
              ) : (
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
                  className="lucide lucide-menu w-6 h-6 text-white/80"
                >
                  <line x1="4" x2="20" y1="12" y2="12"></line>
                  <line x1="4" x2="20" y1="6" y2="6"></line>
                  <line x1="4" x2="20" y1="18" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
        {showMenu && (
          <div className="md:hidden border-t border-cyan-500/30 bg-black/95">
            <div className="px-4 py-4 space-y-4">
              {/* 🔥 New Arrivals */}
              <button className="hover-lift press focus-glow ring-0 block w-full text-left text-white hover:text-cyan-400 font-medium transition-all duration-200 pixel-text py-2">
                🔥 New Arrivals
              </button>

              {/* 🛒 Cart */}
              <button
                onClick={() => router.push("/cart")}
                className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm pixel-button w-full"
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
                  className="lucide lucide-shopping-cart w-4 h-4"
                >
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
                <span className="font-medium ml-2">Cart (3)</span>
              </button>

              {/* Business Section */}
              <div className="border-t border-cyan-500/30 pt-4 space-y-3">
                <div className="text-white/60 text-xs uppercase tracking-wider px-2">
                  For Business
                </div>

                <button className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium transition-all duration-200 w-full px-2 py-2">
                  <span>📦</span>
                  <span>Bulk Purchase</span>
                </button>

                <button className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium transition-all duration-200 w-full px-2 py-2">
                  <span>🔗</span>
                  <span>eBay Integration</span>
                </button>

                <button className="hover-lift press focus-glow ring-0 flex items-center justify-between text-white hover:text-cyan-400 font-medium transition-all duration-200 w-full px-2 py-2">
                  <div className="flex items-center space-x-2">
                    <span>🤝</span>
                    <span>Pakku Connect</span>
                  </div>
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
                    className="lucide lucide-external-link w-4 h-4"
                  >
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </button>
              </div>

              {/* Auth Section */}
              <div className="border-t border-cyan-500/30 pt-4 space-y-3">
                <button
                  onClick={() => router.push("/signin")}
                  className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium transition-all duration-200 w-full px-2 py-2"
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
                    className="lucide lucide-user w-5 h-5"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>Sign In</span>
                </button>

                <button
                  onClick={() => router.push("/register")}
                  className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm pixel-button w-full"
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
