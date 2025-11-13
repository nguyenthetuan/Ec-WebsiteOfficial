"use client";
import axios from "axios";
import { useCallback, useMemo, useState } from "react";
import useSWR, { mutate as globalMutate } from "swr";
import TableHistory from "./compoents/TableHistory";
import moment from "moment";
import SearchButtons from "./compoents/SearchButton";
import * as XLSX from "xlsx";
import Loading from "@/components/UI/Loading";
const HEADER_HISTORY_KEY_WORD = `/api/account/history?searchKeyword=&pageIndex=1&pageSize=10&searchType=word&startDate=null&endDate=null`;
const HEADER_HISTORY_KEY_URL = `/api/account/history?searchKeyword=&pageIndex=1&pageSize=10&searchType=url&startDate=null&endDate=null`;

const fetcher = (url) => axios.get(url).then((res) => res);
const HistoryPage = () => {
  const [searchKeyword, setKeyword] = useState("");
  const [pageIndex, setPageIndex] = useState(1);
  const [searchType, setSearchType] = useState("");
  const pageSize = 10;
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [lastSelectedIndex, setLastSelectedIndex] = useState<string | null>(
    null
  );
  const [checkAll, setCheckAll] = useState(false);
  const handleCheckboxChange = (idSelect: string, e: React.MouseEvent) => {
    const shiftKey = e.shiftKey;
    const orderedIds = data?.data?.Data?.data?.map((item) => item.ID); // ✅ Tạo tại chỗ
    setSelectedIds((prev) => {
      if (shiftKey && lastSelectedIndex !== null) {
        const startIndex = orderedIds.indexOf(lastSelectedIndex);
        const endIndex = orderedIds.indexOf(idSelect);
        if (startIndex === -1 || endIndex === -1) return prev;
        const [start, end] =
          startIndex < endIndex
            ? [startIndex, endIndex]
            : [endIndex, startIndex];

        const range = orderedIds.slice(start, end + 1);
        const merged = Array.from(new Set([...prev, ...range]));
        return merged;
      }
      const isSelected = prev.includes(idSelect);
      const newSelected = isSelected
        ? prev.filter((id) => id !== idSelect)
        : [...prev, idSelect];

      if (isSelected) {
        setLastSelectedIndex(null);
      } else {
        setLastSelectedIndex(idSelect);
      }

      return newSelected;
    });

    if (shiftKey) {
      setLastSelectedIndex(idSelect);
    }
  };
  const handleSelectAll = () => {
    if (checkAll) {
      setSelectedIds([]);
    } else {
      setSelectedIds(data?.data?.Data?.data?.map((item) => item.ID));
    }
  };

  const handDeleteAll = async () => {
    try {
      const res = await axios.post("/api/account/history/delete");
      if (res.status === 200) {
        resetSelect();
        await mutateData(); // ✅ refresh lại danh sách
      } else {
        alert("Failed to delete items.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting history.");
    }
  };

  const resetSelect = () => {
    setSelectedIds([]);
    setLastSelectedIndex(null);
    setCheckAll(false);
  };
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
  console.log("data", data);

  const [selectedRange, setSelectRang] = useState(null);
  const handleChange = (e) => {
    const value = e.target.value;
    const today = moment();
    setSelectRang(value);
    switch (value) {
      case "all":
        setStartDate(null);
        setEndDate(null);
        break;
      case "7d":
        setStartDate(today.clone().subtract(7, "days").format("YYYY-MM-DD"));
        setEndDate(today.format("YYYY-MM-DD"));
        break;
      case "30d":
        setStartDate(today.clone().subtract(30, "days").format("YYYY-MM-DD"));
        setEndDate(today.format("YYYY-MM-DD"));
        break;
      default:
        break;
    }
  };

  const deleteSearchHistory = async (id) => {
    try {
      const idsToDelete = id ? [id] : selectedIds;
      const res = await axios.post("/api/account/history", {
        ids: idsToDelete,
      });
      if (res.status === 200) {
        resetSelect();
        globalMutate(HEADER_HISTORY_KEY_WORD);
        globalMutate(HEADER_HISTORY_KEY_URL);
        await mutateData(); // ✅ refresh lại danh sách
      } else {
        alert("Failed to delete items.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting history.");
    }
  };

  const totalPage = useMemo(() => {
    return Math.ceil(data?.data?.Data?.totalRow / pageSize);
  }, [data]);

  const exportSearchHistoryToExcel = useCallback(
    (data) => {
      console.log("data", data?.Data?.data?.length);

      if (!data?.data.Data?.data?.length) {
        alert("Không có dữ liệu để xuất Excel");
        return;
      }

      const items = data.data.Data.data;

      // Chuẩn bị dữ liệu cho Excel
      const formattedData = items.map((item) => ({
        Date: new Date(item.SearchDate).toLocaleString("vi-VN"),
        Type: item.SearchType,
        Query: item.SearchTerm,
      }));

      // Tạo worksheet và workbook
      const worksheet = XLSX.utils.json_to_sheet(formattedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "SearchHistory");

      // Ghi trực tiếp ra file (Không cần file-saver)
      XLSX.writeFile(
        workbook,
        `SearchHistory_${new Date().toISOString().split("T")[0]}.xlsx`
      );
    },
    [data]
  );

  function downloadJSON(data, filename = "data.json") {
    // Chuyển object thành chuỗi JSON
    const jsonStr = JSON.stringify(data, null, 2);

    // Tạo Blob (đại diện cho file)
    const blob = new Blob([jsonStr], { type: "application/json" });

    // Tạo URL tạm cho Blob
    const url = URL.createObjectURL(blob);

    // Tạo thẻ <a> ẩn để tải file
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);

    // Click tự động để tải
    a.click();

    // Dọn dẹp
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 items-center">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => history.back()}
            className="hover-lift press focus-glow ring-0 flex items-center space-x-2 text-white/80 hover:text-cyan-400 transition-colors"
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
              className="lucide lucide-arrow-left w-5 h-5"
            >
              <path d="m12 19-7-7 7-7"></path>
              <path d="M19 12H5"></path>
            </svg>
            <span className="font-medium">Back to Home</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white pixel-font">
              Search History
            </h1>
            <p className="text-white/70">
              Manage your search history and quickly repeat searches
            </p>
          </div>
        </div>
        <div className="md:hidden">
          <button className="p-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors">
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
              className="lucide lucide-more-vertical w-5 h-5"
            >
              <circle cx="12" cy="12" r="1"></circle>
              <circle cx="12" cy="5" r="1"></circle>
              <circle cx="12" cy="19" r="1"></circle>
            </svg>
          </button>
        </div>
      </div>

      <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
        <div className="flex-row flex">
          <div className="flex-1 max-w-md">
            <div className="relative">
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
                className="lucide lucide-search absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <input
                type="text"
                placeholder="Search in history"
                onChange={(text) => setKeyword(text.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus-glow ring-0"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 ml-2">
            <select
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus-glow ring-0"
              value={selectedRange}
              onChange={handleChange}
            >
              <option value="all">All time</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="custom">Custom range</option>
            </select>
            {selectedRange === "custom" && (
              <div className="flex space-x-2 text-white">
                <input
                  type="date"
                  className="px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus-glow ring-0 w-36"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <input
                  type="date"
                  className="px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus-glow ring-0 w-36"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            )}

            <SearchButtons
              onChange={(btn) => setSearchType(btn)}
              setPage={setPageIndex}
            />
          </div>
        </div>
        <div className="flex row items-center justify-between mt-5">
          <div className="text-white/70">Showing 1 of 1 searches</div>
          <div className="flex items-center space-x-2">
            {selectedIds.length !== 0 && (
              <button
                onClick={() => deleteSearchHistory(null)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center space-x-2"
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
                <span>Delete selected</span>
              </button>
            )}
            <button
              onClick={() => exportSearchHistoryToExcel(data)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center space-x-2"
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
                className="lucide lucide-download w-4 h-4"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" x2="12" y1="15" y2="3"></line>
              </svg>
              <span>CSV</span>
            </button>

            <button
              onClick={() => downloadJSON(data?.data?.Data)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center space-x-2"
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
                className="lucide lucide-download w-4 h-4"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" x2="12" y1="15" y2="3"></line>
              </svg>
              <span>JSON</span>
            </button>

            <button
              onClick={handDeleteAll}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center space-x-2"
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
                className="lucide lucide-trash2 w-4 h-4"
              >
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                <line x1="10" x2="10" y1="11" y2="17"></line>
                <line x1="14" x2="14" y1="11" y2="17"></line>
              </svg>
              <span>Clear all</span>
            </button>
          </div>
        </div>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-10">
          <Loading />
        </div>
      ) : (
        <TableHistory
          data={data?.data?.Data}
          handleCheckboxChange={handleCheckboxChange}
          resetSelect={resetSelect}
          selectedIds={selectedIds}
          checkAll={checkAll}
          deleteSearchHistory={deleteSearchHistory}
          setCheckAll={setCheckAll}
          handleSelectAll={handleSelectAll}
          totalPage={totalPage}
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
        />
      )}
    </div>
  );
};

export default HistoryPage;
