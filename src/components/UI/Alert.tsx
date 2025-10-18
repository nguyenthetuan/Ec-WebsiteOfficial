"use client";

import { CircleAlert } from "lucide-react";
import React, { JSX, useEffect, useState } from "react";

type Severity = "success" | "info" | "warning" | "error";

interface AlertProps {
  severity?: Severity;
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  autoHideDuration?: number;
  closable?: boolean;
  className?: string;
}

const colors: Record<
  Severity,
  { bg: string; border: string; text: string; icon: string }
> = {
  success: {
    bg: "bg-[#1b5e20]", // deep green (MUI dark success)
    border: "border-[#2e7d32]",
    text: "text-[#e8f5e9]",
    icon: "text-[#81c784]",
  },
  info: {
    bg: "bg-[#0d47a1]", // deep blue
    border: "border-[#1565c0]",
    text: "text-[#e3f2fd]",
    icon: "text-[#64b5f6]",
  },
  warning: {
    bg: "bg-[#f57f17]", // amber tone
    border: "border-[#fbc02d]",
    text: "text-[#fff8e1]",
    icon: "text-[#ffe082]",
  },
  error: {
    bg: "bg-[#b71c1c]", // deep red
    border: "border-[#d32f2f]",
    text: "text-[#ffebee]",
    icon: "text-[#ef9a9a]",
  },
};

const icons: Record<Severity, JSX.Element> = {
  success: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm-1.2 14.3-3.5-3.6 1.4-1.4 2.1 2.1 4.9-5 1.4 1.4-6.3 6.5Z" />
    </svg>
  ),
  info: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm.75 15h-1.5v-6h1.5v6Zm0-8h-1.5V7h1.5v2Z" />
    </svg>
  ),
  warning: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M1 21h22L12 2 1 21Zm12-3h-2v-2h2v2Zm0-4h-2v-4h2v4Z" />
    </svg>
  ),
  error: <CircleAlert color="red" />,
};

export default function Alert({
  severity = "info",
  title,
  children,
  onClose,
  autoHideDuration,
  closable = true,
  className = "",
}: AlertProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setOpen(true);
  }, [severity, title, children]);

  useEffect(() => {
    if (!autoHideDuration || !open) return;
    const timer = setTimeout(() => {
      setOpen(false);
      onClose?.();
    }, autoHideDuration);
    return () => clearTimeout(timer);
  }, [autoHideDuration, open, onClose]);

  if (!open) return null;

  const color = colors[severity];

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-md border shadow-md ${color.bg} ${color.border} ${color.text} ${className}`}
    >
      <div className={`${color.icon} mt-0.5`}>{icons[severity]}</div>
      <div className="flex-1 text-sm leading-relaxed">
        {title && <div className="font-semibold mb-0.5">{title}</div>}
        <div>{children}</div>
      </div>
      {closable && (
        <button
          onClick={() => {
            setOpen(false);
            onClose?.();
          }}
          className="text-white/70 hover:text-white transition"
        >
          ✕
        </button>
      )}
    </div>
  );
}
