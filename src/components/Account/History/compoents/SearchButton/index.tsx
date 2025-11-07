import { useState } from "react";

const searchButtons = [
  {
    key: "word",
    label: "Word Search",
    color: "text-blue-400",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="lucide lucide-file-text w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
        <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
        <path d="M10 9H8"></path>
        <path d="M16 13H8"></path>
        <path d="M16 17H8"></path>
      </svg>
    ),
  },
  {
    key: "image",
    label: "Photo Search",
    color: "text-green-400",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="lucide lucide-image w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
        <circle cx="9" cy="9" r="2"></circle>
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
      </svg>
    ),
  },
  {
    key: "category",
    label: "Category Browse",
    color: "text-purple-400",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="lucide lucide-folder w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path>
      </svg>
    ),
  },
  {
    key: "url",
    label: "URL Search",
    color: "text-orange-400",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="lucide lucide-link w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
      </svg>
    ),
  },
];

export default function SearchButtons({ onChange, setPage }) {
  const [selectedKeys, setSelectedKeys] = useState([]);

  const handleClick = (key) => {
    setSelectedKeys((prev) => {
      const newKeys = prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key];
      setPage(1);
      // ✅ Gửi danh sách ra component cha
      onChange?.(newKeys);
      return newKeys;
    });
  };

  return (
    <div className="flex space-x-2 items-center">
      {searchButtons.map((btn, index) => {
        const isSelected = selectedKeys.includes(btn.key);
        return (
          <button
            key={index}
            className={`h-13 px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 bg-white/10 text-white/80 hover:bg-white/20`}
            style={{
              backgroundColor: isSelected
                ? "rgb(6 182 212 / var(--tw-bg-opacity, 1))" // ✅ màu cyan khi được chọn
                : "rgba(255,255,255,0.1)", // màu mờ khi chưa chọn
            }}
            onClick={() => handleClick(btn.key)}
          >
            <span className={btn.color}>{btn.icon}</span>
            <span>{btn.label}</span>
          </button>
        );
      })}
    </div>
  );
}
