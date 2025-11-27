"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import AccountDropdown from "./AccountDropdown";
import axios from "axios";
import useSWR, { mutate } from "swr";
import {
  ChevronDown,
  Clock,
  ExternalLink,
  Menu,
  Search,
  ShoppingCart,
  Trash2,
  User,
  X,
} from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import FCMNotificationToast from "../Notification/FCMNotificationToast";
import useSWRMutation from "swr/mutation";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";
const fetcher = (url: string) => axios.get(url).then((res) => res);
const post = (url: string, { arg }) =>
  axios.post(url, arg).then((res) => res.data);

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const nameSearch = searchParams.get("nameSearch");

  const userState = useSelector((state: any) => state.auth);
  const cart = useSelector((state: RootState) => state.cart);
  const email = userState?.email;

  const [isMounted, setIsMounted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showSearchType, setShowSearchType] = useState(false);
  const [showMobileSearchBar, setShowMobileSearchBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState(nameSearch);
  const [searchType, setSearchType] = useState("word");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const refSearchType = useRef(null);

  const queryString = new URLSearchParams({
    searchKeyword: "",
    pageIndex: "1",
    pageSize: "10",
    searchType,
    startDate: "",
    endDate: "",
  }).toString();

  const { trigger: deleteHistory } = useSWRMutation(
    "/api/account/history",
    post
  );
  const { trigger: clearHistory } = useSWRMutation(
    "/api/account/history/delete",
    post
  );

  const { data, mutate: mutateData } = useSWR(
    `/api/account/history?${queryString}`,
    fetcher
  );

  useEffect(() => setIsMounted(true), []);
  useEffect(() => setShowMenu(false), [pathname]);

  useEffect(() => {
    const fn = (event: any) => {
      if (
        refSearchType.current &&
        !refSearchType.current.contains(event.target)
      )
        setShowSearchType(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  useEffect(() => {
    const fn = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      )
        setShowDropdown(false);
    };
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, []);

  useEffect(() => {
    setSearchQuery(nameSearch);
  }, [nameSearch]);

  const toggleMenu = () => setShowMenu((p) => !p);
  const toggleDropdown = () => setShowDropdown((p) => !p);
  const handleToggleMobileSearchBar = () => setShowMobileSearchBar((p) => !p);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!searchQuery?.trim()) return;

    if (searchType === "word" || searchType === "url") {
      const formData = new FormData();
      formData.append("SearchType", searchType);
      formData.append("SearchTerm", searchQuery);
      try {
        await axios.post("/api/account/history/create", formData);
        mutateData();
      } catch {}
      router.push(
        `/search?nameSearch=${encodeURIComponent(searchQuery)}&searchType=${searchType}`
      );
    }
  };

  const handleRoute = (type: string) => {
    setSearchType(type);
    setShowSearchType(false);
    if (type === "word") return router.push("/search");
    if (type === "photo") return router.push("/search/photo");
    if (type === "category") return router.push("/search/categories");
    if (type === "url") return router.push("/search/url");
  };

  const handleSearch = async (item: any) => {
    setShowHistory(false);
    if (!item.SearchTerm) return;

    const type = item.SearchType;

    if (type === "word" || type === "url") {
      return router.push(
        `/search?nameSearch=${item.SearchTerm}&searchType=${type}`
      );
    }

    if (type === "category") {
      return router.push(`/search?categoryId=${item.SearchTerm}`);
    }

    if (type === "image") {
      try {
        const url = `${BASE_URL}${item.SearchTerm}?t=${Date.now()}`;
        const res = await fetch(url, { cache: "no-cache" });
        const blob = await res.blob();
        const file = new File([blob], "image.jpg", { type: blob.type });

        localStorage.setItem("searchImageData", await blobToBase64(blob));
        localStorage.setItem(
          "searchImageFile",
          JSON.stringify({
            name: file.name,
            type: file.type,
            size: file.size,
          })
        );

        router.push(`/search?searchType=photo`);
      } catch {
        router.push(`/search?searchType=photo`);
      }
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onloadend = () => resolve(r.result as string);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });

  const deleteSearchHistory = async (id: number) => {
    mutate(
      `/api/account/history?${queryString}`,
      (data: any) => {
        if (!data?.data?.Data?.data) return data;
        return {
          ...data,
          data: {
            ...data.data,
            Data: {
              ...data.data.Data,
              data: data.data.Data.data.filter((x: any) => x.ID !== id),
            },
          },
        };
      },
      false
    );

    try {
      await deleteHistory({ ids: [id] });
    } catch {
      mutate(`/api/account/history?${queryString}`);
    }
  };

  const viewAllHistory = () => {
    router.push(`/account/history`);
    setShowHistory(false);
  };

  const handDeleteAll = async () => {
    mutate(
      `/api/account/history?${queryString}`,
      (current: any) => {
        if (!current?.data?.Data?.data) return current;
        return {
          ...current,
          data: {
            ...current.data,
            Data: { ...current.data.Data, data: [] },
          },
        };
      },
      false
    );

    try {
      await clearHistory();
      mutate(
        `/api/account/history?${queryString}`,
        { data: { Data: { data: [] } } },
        false
      );
    } catch {
      mutate(`/api/account/history?${queryString}`);
    }
  };

  if (!isMounted) return null;

  return (
    <>
      <FCMNotificationToast />
      <header className="bg-black/90 backdrop-blur-sm border-b border-cyan-500/30 sticky top-0 z-50 transition-all duration-300">
        <div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 gap-3">
              {/* LEFT SECTION */}
              <div className="flex items-center space-x-8">
                <button
                  onClick={() => router.push("/")}
                  className="hover-lift press focus-glow ring-0 flex items-center space-x-3 transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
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

                <nav className="hidden lg:flex space-x-6">
                  <button
                    onClick={() => router.push("/search")}
                    className="font-orbitron hover-lift press focus-glow ring-0 text-white hover:text-cyan-400 font-medium transition-all duration-200 hover:scale-105 pixel-text relative group"
                  >
                    🔥 New Arrivals
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-200 group-hover:w-full"></span>
                  </button>
                </nav>
              </div>

              {/* SEARCH BAR AREA */}
              <div
                className={`absolute bg-black/90 lg:bg-transparent py-4 top-16 left-0 right-0 lg:top-0 lg:relative ${
                  showMobileSearchBar ? "hidden lg:block" : "block"
                }`}
              >
                <div className="lg:flex flex-1 max-w-2xl mx-8 items-center gap-4">
                  <div className="w-full relative flex items-center justify-center">
                    <div className="relative flex flex-1 items-stretch max-w-xl">
                      <div className="relative">
                        <button
                          onClick={() => setShowSearchType(!showSearchType)}
                          type="button"
                          className="h-10 px-3 text-sm bg-white/10 border border-white/20 text-white/80 rounded-l-lg hover:bg-white/20 inline-flex items-center gap-2 whitespace-nowrap"
                        >
                          <span>📝</span>
                          <span>{searchType}</span>
                          <ChevronDown className="w-4 h-4 text-white/60" />
                        </button>

                        {showSearchType && (
                          <div
                            ref={refSearchType}
                            className="absolute left-0 top-full mt-2 w-48 bg-black/90 border-cyan-500/30 border rounded-lg overflow-hidden z-50"
                          >
                            <button
                              onClick={() => handleRoute("word")}
                              className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                                searchType === "word"
                                  ? "text-cyan-400"
                                  : "text-white/80"
                              }`}
                            >
                              <span className="mr-2">📝</span>Word
                            </button>

                            <button
                              onClick={() => handleRoute("photo")}
                              className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                                searchType === "photo"
                                  ? "text-cyan-400"
                                  : "text-white/80"
                              }`}
                            >
                              <span className="mr-2">📸</span>Photo
                            </button>

                            <button
                              onClick={() => handleRoute("category")}
                              className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${
                                searchType === "category"
                                  ? "text-cyan-400"
                                  : "text-white/80"
                              }`}
                            >
                              <span className="mr-2">📂</span>Categories
                            </button>

                            <button
                              onClick={() => handleRoute("url")}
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

                      <form className="flex-1">
                        <div className="flex">
                          <input
                            disabled={
                              searchType === "category" ||
                              searchType === "photo"
                            }
                            onFocus={() => {
                              if (searchType !== "word" && searchType !== "url")
                                return;
                              setShowHistory(true);
                            }}
                            onBlur={() => setShowHistory(false)}
                            type="text"
                            value={searchQuery || ""}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder='Enter keywords like "Pokemon cards", "Sony camera"...'
                            className="h-10 flex-1 px-4 bg-white/10 border-y border-r border-l-0 border-white/20 text-white text-sm placeholder-white/40 rounded-r-none"
                          />
                          <button
                            onClick={handleSubmit}
                            disabled={
                              searchType === "category" ||
                              searchType === "photo"
                            }
                            className="h-10 px-4 inline-flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 text-black rounded-r-lg hover:from-cyan-400 hover:to-blue-400 transition-all"
                          >
                            <Search className="w-4 h-4" />
                          </button>
                        </div>

                        {showHistory && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 border border-white/20 rounded-lg shadow-xl backdrop-blur-sm z-50 overflow-hidden">
                            <div className="px-4 py-3 border-b border-white/10 bg-white/5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <Clock className="w-4 h-4 text-cyan-400" />
                                  <span className="text-sm font-medium text-white">
                                    Recent searches
                                  </span>
                                </div>
                                <button className="p-1 hover:bg-white/10 rounded">
                                  <X className="w-4 h-4 text-white/60" />
                                </button>
                              </div>
                            </div>

                            <div className="max-h-80 overflow-y-auto">
                              {data?.data?.Data?.data?.map((item: any) => (
                                <div
                                  key={item.ID}
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => handleSearch(item)}
                                  className="w-full px-4 py-3 cursor-pointer transition-colors border-b border-white/5 last:border-b-0 hover:bg-white/10"
                                >
                                  <div className="flex space-x-3">
                                    <div className="flex-shrink-0">
                                      <span className="text-lg">
                                        {item.SearchType === "image"
                                          ? "📸"
                                          : "📝"}
                                      </span>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                      <div className="text-xs font-medium text-cyan-400 uppercase mb-1">
                                        {item.SearchType === "image"
                                          ? "Image Search"
                                          : item.SearchType === "url"
                                            ? "Url Search"
                                            : "Word Search"}
                                      </div>

                                      <div className="text-sm text-white font-medium truncate">
                                        {item.SearchTerm}
                                      </div>
                                      <div className="text-xs text-white/50">
                                        {new Date(
                                          item.SearchDate
                                        ).toLocaleDateString("en-US")}
                                      </div>
                                    </div>

                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        deleteSearchHistory(item.ID);
                                      }}
                                      className="p-5 rounded text-white/60 hover:text-red-400 hover:bg-white/10"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {data?.data?.Data?.data?.length === 0 ? (
                              <div className="h-10"></div>
                            ) : (
                              <div className="px-4 py-3 border-t border-white/10 bg-white/5 space-y-2">
                                <button
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => viewAllHistory()}
                                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-cyan-400"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  <span>View all history</span>
                                </button>

                                <button
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={handDeleteAll}
                                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-white/60 hover:bg-white/10 hover:text-red-400"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  <span>Clear all</span>
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </form>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SECTION */}
              <NotificationDropdown />

              <div className="flex items-center space-x-4">
                <button
                  className="lg:hidden hover-lift press focus-glow ring-0 p-2 hover:bg-white/10 rounded-lg transition-all"
                  onClick={handleToggleMobileSearchBar}
                >
                  {showMobileSearchBar ? (
                    <Search className="w-5 h-5 text-white/80" />
                  ) : (
                    <X className="w-5 h-5 text-white/80" />
                  )}
                </button>

                <button
                  onClick={() => router.push("/cart")}
                  className="font-orbitron hidden lg:flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm font-bold space-x-2 pixel-button relative overflow-hidden group"
                >
                  <ShoppingCart className="w-4 h-4 text-white/80" />
                  <span className="font-medium">{cart.TotalItems}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                </button>

                <div className="hidden lg:flex items-center space-x-3">
                  {email ? (
                    <div className="relative">
                      <button
                        onClick={toggleDropdown}
                        ref={buttonRef}
                        className="hover-lift press focus-glow ring-0 hidden md:flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-all"
                      >
                        <User className="w-4 h-4 text-white/80" />
                        <span className="text-white/80 text-sm">{email}</span>
                        <ChevronDown className="w-4 h-4 text-white/60" />
                      </button>

                      {showDropdown && (
                        <div
                          ref={dropdownRef}
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 mt-2"
                        >
                          <div className="absolute right-0 top-full mt-2 w-56 bg-black/90 border border-cyan-500/30 rounded-lg shadow-lg overflow-hidden">
                            <AccountDropdown className="text-sm" />
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => router.push("/auth/signin")}
                        className="hover-lift press focus-glow ring-0 text-white/80 hover:text-cyan-400 font-medium px-4 py-2"
                      >
                        Sign In
                      </button>

                      <button
                        onClick={() => router.push("/auth/register")}
                        className="uppercase font-orbitron inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm pixel-button"
                      >
                        Register
                      </button>
                    </>
                  )}
                </div>

                <button
                  onClick={toggleMenu}
                  className="hover-lift press focus-glow ring-0 lg:hidden p-2 hover:bg-white/10 rounded-lg transition-all"
                >
                  {showMenu ? (
                    <X className="w-6 h-6 text-white/80" />
                  ) : (
                    <Menu className="w-6 h-6 text-white/80" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE MENU */}
          {showMenu && (
            <div className="absolute top-16 left-0 right-0 lg:hidden border-t border-cyan-500/30 bg-black/95">
              {email ? (
                <div>
                  <div className="px-4 py-4 space-y-4 border-b border-cyan-500/30">
                    <button className="hover-lift press focus-glow ring-0 block w-full text-left text-white hover:text-cyan-400 font-medium py-2 pixel-text">
                      🔥 New Arrivals
                    </button>
                    <button
                      onClick={() => router.push("/cart")}
                      className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm pixel-button w-full"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span className="font-medium ml-2">Cart</span>
                    </button>
                  </div>
                  <AccountDropdown className="md:text-xl" />
                </div>
              ) : (
                <div className="px-4 py-4 space-y-4">
                  <button className="hover-lift press focus-glow ring-0 block w-full text-left text-white hover:text-cyan-400 font-medium py-2 pixel-text">
                    🔥 New Arrivals
                  </button>

                  <button
                    onClick={() => router.push("/cart")}
                    className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm pixel-button w-full"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span className="font-medium ml-2">Cart</span>
                  </button>

                  <div className="border-t border-cyan-500/30 pt-4 space-y-3">
                    <div className="text-white/60 text-xs uppercase tracking-wider px-2">
                      For Business
                    </div>

                    <button className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium w-full px-2 py-2">
                      <span>📦</span>
                      <span>Bulk Purchase</span>
                    </button>

                    <button className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium w-full px-2 py-2">
                      <span>🔗</span>
                      <span>eBay Integration</span>
                    </button>

                    <button className="hover-lift press focus-glow ring-0 flex items-center justify-between text-white hover:text-cyan-400 font-medium w-full px-2 py-2">
                      <div className="flex items-center space-x-2">
                        <span>🤝</span>
                        <span>Pakku Connect</span>
                      </div>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="border-t border-cyan-500/30 pt-4 space-y-3">
                    <button
                      onClick={() => router.push("/auth/signin")}
                      className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium w-full px-2 py-2"
                    >
                      <User className="w-5 h-5" />
                      <span>Sign In</span>
                    </button>

                    <button
                      onClick={() => router.push("/auth/register")}
                      className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm font-bold pixel-button w-full"
                    >
                      Register
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
