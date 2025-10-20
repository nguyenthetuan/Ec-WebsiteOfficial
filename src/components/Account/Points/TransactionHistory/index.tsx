"use client";
import React, { useState } from "react";
import {
  Settings,
  Search,
  Columns2,
  Download,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  ArrowUpDown,
} from "lucide-react";

const TransactionHistory = () => {
  const [page, setPage] = useState(0);
  return (
    <div className="mt-8">
      {/* Header */}
      <h2 className="text-2xl font-bold text-white mb-6 pixel-font flex items-center space-x-2">
        <Settings className="w-6 h-6 text-cyan-400" />
        <span>Transaction History</span>
      </h2>

      <div className="space-y-6">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {[
            { label: "All Transactions", count: 0, active: true },
            { label: "Earned", count: 0 },
            { label: "Used", count: 0 },
            { label: "Adjustments", count: 0 },
          ].map((btn, idx) => (
            <button
              key={idx}
              className={`hover-lift press focus-glow ring-0 px-4 py-2 rounded-lg font-medium transition-all pixel-button flex items-center space-x-2 ${
                btn.active
                  ? "bg-cyan-500 text-black shadow-lg"
                  : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/20"
              }`}
            >
              <span>{btn.label}</span>
              <span className="text-xs opacity-75">({btn.count})</span>
            </button>
          ))}
        </div>

        {/* Table Section */}
        <div className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl overflow-hidden">
          {/* Toolbar */}
          <div className="space-y-4 bg-gray-900">
            <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white" />
                  <input
                    placeholder="Search transactions..."
                    className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                  <Columns2 className="w-4 h-4 text-white" />
                  <span className="text-white">Columns</span>
                </button>

                <div className="flex space-x-1">
                  <button className="flex items-center space-x-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-white" />
                    <span className="text-white">CSV</span>
                  </button>
                  <button className="flex items-center space-x-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-white" />
                    <span className="text-white">JSON</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden relative">
              <div className="absolute top-1/2 right-2 -translate-y-1/2 pointer-events-none z-10 bg-cyan-400/10 rounded-full p-2 border border-cyan-400/30">
                <svg
                  className="w-4 h-4 text-cyan-400 animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>

              <div
                className="overflow-x-auto w-full pb-2 bg-gray-800
                  [&::-webkit-scrollbar]:h-2
                  [&::-webkit-scrollbar-track]:bg-gray-800
                  [&::-webkit-scrollbar-thumb]:bg-gray-600
                  [&::-webkit-scrollbar-thumb:hover]:bg-gray-500
                  "
              >
                <table className="w-full min-w-[1200px]">
                  <thead className="bg-gray-700">
                    <tr>
                      {[
                        "Date",
                        "Type",
                        "Points",
                        "Balance After",
                        "Details",
                      ].map((col, idx) => (
                        <th
                          key={idx}
                          className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                        >
                          <div className="flex items-center space-x-1 cursor-pointer select-none">
                            {col}
                            <ArrowUpDown className="w-4 h-4" />
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-gray-800 divide-y divide-gray-700">
                    {/* Dữ liệu trống */}
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center text-gray-400 py-6"
                      >
                        No transactions yet
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="bg-gray-700 px-6 py-3 flex items-center justify-between">
                <span className="text-sm text-gray-300">
                  Showing 1 to 0 of 0 results
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    disabled
                    className="p-2 hover:bg-gray-600 rounded disabled:opacity-50"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled
                    className="p-2 hover:bg-gray-600 rounded disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-gray-300">Page 1 of 0</span>
                  <button
                    disabled
                    className="p-2 hover:bg-gray-600 rounded disabled:opacity-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    disabled
                    className="p-2 hover:bg-gray-600 rounded disabled:opacity-50"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-400 pixel-font">
              +0
            </div>
            <div className="text-white/60 text-sm">Total Earned</div>
          </div>
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-400 pixel-font">0</div>
            <div className="text-white/60 text-sm">Total Used</div>
          </div>
          <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-cyan-400 pixel-font">0</div>
            <div className="text-white/60 text-sm">Total Transactions</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
