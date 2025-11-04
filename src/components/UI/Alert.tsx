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
  { base: string; border: string; text: string; glow: string }
> = {
  success: {
    base: "bg-emerald-500/10", // was 15% → now 35% for stronger color
    border: "border-emerald-400",
    text: "text-emerald-50",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.45)]",
  },
  info: {
    base: "bg-blue-500/10",
    border: "border-blue-400",
    text: "text-blue-50",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.45)]",
  },
  warning: {
    base: "bg-amber-500/10",
    border: "border-amber-400",
    text: "text-amber-50",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.45)]",
  },
  error: {
    base: "bg-red-500/10",
    border: "border-red-400",
    text: "text-red-50",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.45)]",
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
  error: <CircleAlert className="w-5 h-5 text-red-300" />,
};

export default function Alert({
  severity = "info",
  title,
  children,
  onClose,
  autoHideDuration = 3000,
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
      className={`flex items-start gap-3 px-4 py-3 rounded-xl border backdrop-blur-md transition-all ${color.base} ${color.border} ${color.text} ${color.glow} ${className}`}
    >
      <div className="mt-0.5">{icons[severity]}</div>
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
          className="text-white/70 hover:text-white transition text-sm font-bold"
        >
          ✕
        </button>
      )}
    </div>
  );
}
