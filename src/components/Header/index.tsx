"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import AccountDropdown from "./AccountDropdown";
import axios from "axios";
import useSWR, { mutate } from "swr";
const fetcher = (url) => axios.get(url).then((res) => res);
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";
import { ChevronDown, ExternalLink, Menu, MessageCircle, Search, ShoppingCart, User, X } from "lucide-react";

const Header = () => {


  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);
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
  const [showHistory, setShowHistory] = useState(false);
  const email = userState?.email;
  const [searchKeyword, setKeyword] = useState("");
  const [pageIndex] = useState(1);
  const pageSize = 10;
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const queryString = new URLSearchParams({
    searchKeyword,
    pageIndex: pageIndex.toString(),
    pageSize: pageSize.toString(),
    searchType,
    startDate,
    endDate,
  }).toString();
  // ✅ useSWR gọi API có tham số
  const {
    data,
    isLoading,
    error,
    mutate: mutateData,
  } = useSWR(`/api/account/history?${queryString}`, fetcher);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    switch (searchType) {
      case "word":
      case "url": {
        const formData = new FormData();
        formData.append("SearchType", searchType);
        formData.append("SearchTerm", searchQuery);
        try {
          await axios.post("/api/account/history/create", formData);
          mutateData();
        } catch (err) {
          console.error("Failed to create search history:", err);
        }
        router.push(
          `/search?nameSearch=${encodeURIComponent(
            searchQuery
          )}&searchType=${searchType}`
        );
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
        router.push(`/search/url`);
        break;
      default:
        break;
    }
  };

  const handleSearch = async (item) => {
    if (item.SearchTerm !== "") {
      const type = item.SearchType;
      switch (type) {
        case "word":
        case "url":
          router.push(
            `/search?nameSearch=${item.SearchTerm}&searchType=${type}`
          );
          break;
        case "category":
          router.push(`/search?categoryId=${item.SearchTerm}`);
          break;
        case "image":
          try {
            const imageUrl = `${BASE_URL}${item.SearchTerm}`;
            const urlWithTimestamp = `${imageUrl}?t=${Date.now()}`;
            const response = await fetch(urlWithTimestamp, {
              cache: "no-cache",
            });

            if (!response.ok) {
              throw new Error(`Failed to fetch image: ${response.status}`);
            }
            const blob = await response.blob();
            const fileName = item.SearchTerm.split("/").pop() || "image.jpg";
            const file = new File([blob], fileName, {
              type: blob.type || "image/jpeg",
            });
            localStorage.removeItem("searchImageData");
            localStorage.removeItem("searchImageFile");
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64String = reader.result as string;
              localStorage.setItem("searchImageData", base64String);
              localStorage.setItem(
                "searchImageFile",
                JSON.stringify({
                  name: file.name,
                  type: file.type,
                  size: file.size,
                })
              );
              router.push(`/search?searchType=photo`);
            };
            reader.onerror = () => {
              console.error("Error reading file");
              router.push(`/search?searchType=photo`);
            };
            reader.readAsDataURL(file);
          } catch (error) {
            console.error("Error loading image:", error);
            // Vẫn router để user có thể thử lại
            router.push(`/search?searchType=photo`);
          }
          break;
        default:
          break;
      }
    }
  };

  const deleteSearchHistory = async (id) => {
    // 🔹 Xoá ngay trên UI trước
    mutate(
      `/api/account/history?${queryString}`,
      (data) => {
        if (!data?.data?.Data?.data) return data;
        return {
          ...data,
          data: {
            ...data.data,
            Data: {
              ...data.data.Data,
              data: data.data.Data.data.filter((x) => x.ID !== id),
            },
          },
        };
      },
      false // Không fetch lại ngay
    );

    // 🔹 Gọi API thật sự ở background
    try {
      const res = await axios.post("/api/account/history", { ids: [id] });
      if (res.status !== 200) {
        // Nếu API fail → rollback UI
        mutate(`/api/account/history?${queryString}`);
      }
    } catch (error) {
      console.error("Delete error:", error);
      // rollback nếu lỗi
      mutate(`/api/account/history?${queryString}`);
    }
  };

  const viewAllHistory = () => {
    router.push(`/account/history`);
    setShowHistory(false);
  };

  const handDeleteAll = async () => {
    try {
      mutate(
        `/api/account/history?${queryString}`,
        (currentData: any) => {
          if (
            !currentData ||
            !currentData.data ||
            !currentData.data.Data ||
            !currentData.data.Data.data
          ) {
            return currentData;
          }
          return {
            ...currentData,
            data: {
              ...currentData.data,
              Data: {
                ...currentData.data.Data,
                data: [],
              },
            },
          };
        },
        false
      );
      const res = await axios.post("/api/account/history/delete");
      if (res.status === 200) {
        mutate(
          `/api/account/history?${queryString}`,
          { data: { Data: { data: [] } } }, // cập nhật dữ liệu thành rỗng
          false
        );
      }
    } catch (err) {
      mutate(`/api/account/history?${queryString}`);
    }
  };
  if (!isMounted) return null;

  return (
    <>
      {isMounted && (
        <header className="bg-black/90 backdrop-blur-sm border-b border-cyan-500/30 sticky top-0 z-50 transition-all duration-300">
          <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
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
                        <ChevronDown className="w-4 h-4 text-white/60 transition-transform" />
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
                          onClick={() => setShowSearchType(!showSearchType)}
                          type="button"
                          className="h-10 px-3 text-sm bg-white/10 border border-white/20 text-white/80 rounded-l-lg hover:bg-white/20 inline-flex items-center gap-2 whitespace-nowrap"
                          title="Change search type"
                        >
                          <Search className="w-4 h-4" />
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

                      <form className="flex-1">
                        <div className="flex">
                          <input
                            disabled={
                              searchType === "category" ||
                              searchType === "photo"
                            }
                            onFocus={() => {
                              if (
                                searchType === "word" ||
                                searchType === "url"
                              ) {
                                setShowHistory(true);
                              }
                            }}
                            onBlur={() => {
                              setShowHistory(false);
                            }}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder='Enter keywords like "Pokemon cards", "Sony camera"...'
                            className="h-10 flex-1 px-4 bg-white/10 border-y border-r border-l-0 border-white/20 text-white text-sm placeholder-white/40 focus-glow ring-0 rounded-r-none"
                          />
                          <button
                            onClick={handleSubmit}
                            disabled={
                              searchType === "category" ||
                              searchType === "photo"
                            }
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
                        {showHistory && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 border border-white/20 rounded-lg shadow-xl backdrop-blur-sm z-50 overflow-hidden ">
                            <div className="px-4 py-3 border-b border-white/10 bg-white/5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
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
                                    className="lucide lucide-clock w-4 h-4 text-cyan-400"
                                  >
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 16 14"></polyline>
                                  </svg>
                                  <span className="text-sm font-medium text-white">
                                    Recent searches
                                  </span>
                                </div>
                                <button
                                  className="p-1 hover:bg-white/10 rounded transition-colors"
                                  aria-label="Close suggestions"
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
                                    className="lucide lucide-x w-4 h-4 text-white/60"
                                  >
                                    <path d="M18 6 6 18"></path>
                                    <path d="m6 6 12 12"></path>
                                  </svg>
                                </button>
                              </div>
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                              {data?.data?.Data?.data?.map((item) => (
                                <div
                                  onMouseDown={(e) => e.preventDefault()} // chỉ ngăn mất focus khi click item
                                  onClick={() => handleSearch(item)} // xử lý search
                                  key={item.ID}
                                  role="option"
                                  className="w-full px-4 py-3 cursor-pointer transition-colors border-b border-white/5 last:border-b-0 hover:bg-white/10"
                                >
                                  <div className="flex space-x-3">
                                    <div className="flex-shrink-0">
                                      <span
                                        className="text-lg"
                                        role="img"
                                        aria-label={item.SearchType}
                                      >
                                        {item.SearchType === "image"
                                          ? "📸"
                                          : "📝"}
                                      </span>
                                    </div>

                                    {/* Thông tin nội dung */}
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center space-x-2 mb-1">
                                        <span className="text-xs font-medium text-cyan-400 uppercase">
                                          {item.SearchType === "image"
                                            ? "Image Search"
                                            : item.SearchType === "url"
                                            ? "Url Search"
                                            : "Word Search"}
                                        </span>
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

                                    {/* Nút xóa */}
                                    <div className="flex-shrink-0 flex items-center space-x-1">
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation(); // tránh mất focus / đóng popup
                                          deleteSearchHistory(item.ID);
                                        }}
                                        className="p-5 rounded transition-colors hover:bg-white/10 text-white/60 hover:text-red-400"
                                        aria-label="Delete search"
                                        title="Delete this search"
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
                                          className="lucide lucide-trash2 w-3 h-3"
                                        >
                                          <path d="M3 6h18"></path>
                                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                                          <line
                                            x1="10"
                                            x2="10"
                                            y1="11"
                                            y2="17"
                                          ></line>
                                          <line
                                            x1="14"
                                            x2="14"
                                            y1="11"
                                            y2="17"
                                          ></line>
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="px-4 py-3 border-t border-white/10 bg-white/5 space-y-2">
                              <button
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => viewAllHistory()} // xử lý search
                                role="option"
                                aria-selected="false"
                                className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-cyan-400"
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
                                  className="lucide lucide-external-link w-4 h-4"
                                >
                                  <path d="M15 3h6v6"></path>
                                  <path d="M10 14 21 3"></path>
                                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                </svg>
                                <span>View all history</span>
                              </button>
                              <div
                                onMouseDown={(e) => e.preventDefault()} // chỉ ngăn mất focus khi click item
                              >
                                <button
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handDeleteAll();
                                  }} // xử lý search
                                  role="option"
                                  aria-selected="false"
                                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-white/60 hover:bg-white/10 hover:text-red-400"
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
                                    className="lucide lucide-trash2 w-4 h-4"
                                  >
                                    <path d="M3 6h18"></path>
                                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                                    <line
                                      x1="10"
                                      x2="10"
                                      y1="11"
                                      y2="17"
                                    ></line>
                                    <line
                                      x1="14"
                                      x2="14"
                                      y1="11"
                                      y2="17"
                                    ></line>
                                  </svg>
                                  <span>Clear all</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </form>
                    </div>
                  </div>
                </div>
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

              {/* Right Section: Buttons */}
              <div className="flex items-center space-x-4">
                {/* Mobile search */}
                <button className="md:hidden hover-lift press focus-glow ring-0 p-2 hover:bg-white/10 rounded-lg transition-all duration-200">
                  <Search className="w-5 h-5 text-white/80" />
                </button>

                {/* Cart button */}
                <button
                  onClick={() => router.push("/cart")}
                  className="font-orbitron hidden items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm md:flex space-x-2 pixel-button relative overflow-hidden group"
                >
                  {/* <svg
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
              </svg> */}
                    <ShoppingCart className="w-4 h-4 text-white/80" />
                    <span className="font-medium">{cart.TotalItems}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                  </button>

                  {/* For Business */}
                  <div className="relative" ref={dropdownRef}>
                    <button className="hover-lift press focus-glow ring-0 hidden md:flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-all duration-200">
                      <MessageCircle className="w-4 h-4 text-white/80" />
                      <span className="font-medium">Reviews</span>
                    </button>
                  </div>
                  <div className="hidden md:flex items-center space-x-3">
                    {email ? (
                      <div className="relative">
                        <button
                          onClick={toggleDropdown}
                          ref={buttonRef}
                          className="hover-lift press focus-glow ring-0 hidden md:flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                        >
                          <User className="w-4 h-4 text-white/80" />
                          <span className="text-white/80 text-sm">{email}</span>
                          <ChevronDown className="w-4 h-4 text-white/60 transition-transform" />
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

                {/* Auth buttons */}

                <div className="hidden md:flex items-center space-x-3">
                  {email ? (
                    <div className="relative">
                      <button
                        onClick={toggleDropdown}
                        ref={buttonRef}
                        className="hover-lift press focus-glow ring-0 hidden md:flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                      >
                        <User className="w-4 h-4 text-white/80" />
                        <span className="text-white/80 text-sm">{email}</span>
                        <ChevronDown className="w-4 h-4 text-white/60 transition-transform" />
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
                    <X className="w-6 h-6 text-white/80" />
                  ) : (
                    <Menu className="w-6 h-6 text-white/80" />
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
                    <ShoppingCart className="w-4 h-4" />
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
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Auth Section */}
                  <div className="border-t border-cyan-500/30 pt-4 space-y-3">
                    <button
                      onClick={() => router.push("/signin")}
                      className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white hover:text-cyan-400 font-medium transition-all duration-200 w-full px-2 py-2"
                    >
                      <User className="w-5 h-5" />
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
      )}
    </>
  );
};

export default Header;
