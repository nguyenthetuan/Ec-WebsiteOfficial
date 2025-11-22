"use client";
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  Coins,
  Settings,
  TrendingUp,
} from "lucide-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllCategories } from "@/lib/api/category";
import useSWR from "swr";
import Loading from "@/components/UI/Loading";
import Image from "next/image";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";
const TableHistory = (props) => {
  const history = props?.data?.data;
  const router = useRouter();
  const { data, error, isLoading } = useSWR(
    ["/api/category", { pageSize: 10, pageIndex: 1 }],
    async ([, params]) => await getAllCategories(params),
    { revalidateOnFocus: false, dedupingInterval: 30000 }
  );

  const categories = useMemo(() => {
    return data?.Data || [];
  }, [data]);

  const {
    handleCheckboxChange,
    checkAll,
    selectedIds,
    deleteSearchHistory,
    setCheckAll,
    handleSelectAll,
    pageIndex,
    totalPage,
    setPageIndex,
  } = props;

  const renderTypeSearch = (type) => {
    switch (type) {
      case "image":
        return "Photo Search";
      case "word":
        return "Word Search";
      case "category":
        return "Category Browse";
      case "url":
        return "URL Search";
      default:
        return "";
    }
  };

  const getCategoryName = useMemo(() => {
    const map = new Map();
    categories.forEach((c) => map.set(String(c.ID), c.Name_EN));
    return map;
  }, [categories]);

  const renderSearchTerm = (SearchType, searchTerm) => {
    // Validate searchTerm
    if (!searchTerm || searchTerm.trim() === "") {
      return <span className="text-gray-400">—</span>;
    }
  
    switch (SearchType) {
      case "image":
        const url = `${BASE_URL}${searchTerm}`;
        // Ensure url is valid
        if (!url || url === BASE_URL) {
          return <span className="text-gray-400">—</span>;
        }
        return <Image src={url} alt={searchTerm || "Search image"} width={60} height={60} />;
      case "word":
        return (
          <h5
            style={{
              whiteSpace: "normal",
              wordWrap: "break-word",
              overflow: "visible",
              margin: 0,
            }}
          >
            {searchTerm}
          </h5>
        );
      case "category":
        return (
          <h5
            style={{
              whiteSpace: "normal",
              wordWrap: "break-word",
              overflow: "visible",
              margin: 0,
            }}
          >
            {getCategoryName.get(String(searchTerm)) || "—"}
          </h5>
        );
      case "url":
        if (!searchTerm || searchTerm.trim() === "") {
          return <span className="text-gray-400">—</span>;
        }
        return (
          <a
            href={searchTerm}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            Url_search
          </a>
        );
      default:
        return <span className="text-gray-400">—</span>;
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

  return (
    <div>
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <div className="flex items-center space-x-1 ">
                    <button
                      className="flex items-center justify-center w-5 h-5"
                      onClick={() => {
                        handleSelectAll();
                        setCheckAll(!checkAll);
                      }}
                    >
                      {!checkAll ? (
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
                          className="lucide lucide-square w-4 h-4 text-white/60"
                        >
                          <rect
                            width="18"
                            height="18"
                            x="3"
                            y="3"
                            rx="2"
                          ></rect>
                        </svg>
                      ) : (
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
                          className="lucide lucide-check-square w-4 h-4 text-cyan-400"
                        >
                          <path d="m9 11 3 3L22 4"></path>
                          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                        </svg>
                      )}
                    </button>
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <div className="flex items-center space-x-1 cursor-pointer select-none">
                    Type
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
                      className="lucide lucide-arrow-up-down w-4 h-4"
                    >
                      <path d="m21 16-4 4-4-4"></path>
                      <path d="M17 20V4"></path>
                      <path d="m3 8 4-4 4 4"></path>
                      <path d="M7 4v16"></path>
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <div className="flex items-center space-x-1 cursor-pointer select-none">
                    Query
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
                      className="lucide lucide-arrow-up-down w-4 h-4"
                    >
                      <path d="m21 16-4 4-4-4"></path>
                      <path d="M17 20V4"></path>
                      <path d="m3 8 4-4 4 4"></path>
                      <path d="M7 4v16"></path>
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <div className="flex items-center space-x-1 cursor-pointer select-none">
                    Date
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
                      className="lucide lucide-arrow-up-down w-4 h-4"
                    >
                      <path d="m21 16-4 4-4-4"></path>
                      <path d="M17 20V4"></path>
                      <path d="m3 8 4-4 4 4"></path>
                      <path d="M7 4v16"></path>
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <div className="flex items-center space-x-1 ">Actions</div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {history?.map((item) => {
                return (
                  <tr
                    key={item.ID}
                    className="hover:bg-gray-700 transition-colors "
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      <button
                        className="flex items-center justify-center w-5 h-5"
                        onClick={(e) => {
                          handleCheckboxChange(item.ID, e);
                        }}
                      >
                        {!selectedIds?.includes(item.ID) ? (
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
                            className="lucide lucide-square w-4 h-4 text-white/60 hover:text-white"
                          >
                            <rect
                              width="18"
                              height="18"
                              x="3"
                              y="3"
                              rx="2"
                            ></rect>
                          </svg>
                        ) : (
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
                            className="lucide lucide-check-square w-4 h-4 text-cyan-400"
                          >
                            <path d="m9 11 3 3L22 4"></path>
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                          </svg>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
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
                          className="lucide lucide-file-text w-4 h-4 text-blue-400"
                        >
                          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                          <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                          <path d="M10 9H8"></path>
                          <path d="M16 13H8"></path>
                          <path d="M16 17H8"></path>
                        </svg>
                        <span className="text-sm font-medium text-white">
                          {renderTypeSearch(item.SearchType)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      <div className="max-w-xs">
                        <div className="flex items-center justify-center text-white font-medium truncate h-16 w-20">
                          {renderSearchTerm(item.SearchType, item.SearchTerm)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      <div className="text-sm">
                        <div className="text-white">
                          {moment(item.SearchDate).format("DD/MM/YYYY")}
                        </div>
                        <div className="text-white/60">
                          {moment(item.SearchDate).format("HH:mm:ss A")}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleSearch(item)}
                          className="p-2 hover:bg-white/10 rounded transition-colors text-cyan-400"
                          title="Search again"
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
                            className="lucide lucide-search w-4 h-4"
                          >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                          </svg>
                        </button>
                        <button
                          className="p-2 hover:bg-white/10 rounded transition-colors text-red-400"
                          title="Delete"
                          onClick={() => deleteSearchHistory(item.ID)}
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
                            <line x1="10" x2="10" y1="11" y2="17"></line>
                            <line x1="14" x2="14" y1="11" y2="17"></line>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="bg-gray-700 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-300">
              Showing 1 to {history.length} of {history.length} results
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {pageIndex !== 1 && (
              <>
                <button
                  onClick={() => {
                    setPageIndex(1);
                  }}
                  className="p-2 hover:bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className="lucide lucide-chevrons-left w-4 h-4"
                  >
                    <path d="m11 17-5-5 5-5"></path>
                    <path d="m18 17-5-5 5-5"></path>
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setPageIndex(pageIndex - 1);
                  }}
                  className="p-2 hover:bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className="lucide lucide-chevron-left w-4 h-4"
                  >
                    <path d="m15 18-6-6 6-6"></path>
                  </svg>
                </button>
              </>
            )}
            {totalPage !== 0 && (
              <span className="text-sm text-gray-300">
                Page{pageIndex} of {totalPage}
              </span>
            )}
            {pageIndex !== totalPage && totalPage !== 0 && (
              <>
                <button
                  onClick={() => {
                    setPageIndex(pageIndex + 1);
                  }}
                  className="p-2 hover:bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className="lucide lucide-chevron-right w-4 h-4"
                  >
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setPageIndex(totalPage);
                  }}
                  className="p-2 hover:bg-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className="lucide lucide-chevrons-right w-4 h-4"
                  >
                    <path d="m6 17 5-5-5-5"></path>
                    <path d="m13 17 5-5-5-5"></path>
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableHistory;
