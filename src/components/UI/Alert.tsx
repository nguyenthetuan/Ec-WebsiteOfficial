"use client";

import { CircleAlert, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import React, { JSX, useEffect, useState } from "react";

type Severity = "success" | "info" | "warning" | "error";

interface AlertProps {
  severity?: Severity;
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  autoHideDuration?: number; // Only auto-hide if this is provided
  closable?: boolean;
  className?: string;
}

const colors: Record<
  Severity,
  { base: string; border: string; text: string; glow: string }
> = {
  success: {
    base: "bg-emerald-500/10",
    border: "border-emerald-400",
    text: "text-emerald-300",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.45)]",
  },
  info: {
    base: "bg-blue-500/10",
    border: "border-blue-400",
    text: "text-blue-300",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.45)]",
  },
  warning: {
    base: "bg-amber-500/10",
    border: "border-amber-400",
    text: "text-amber-300",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.45)]",
  },
  error: {
    base: "bg-red-500/10",
    border: "border-red-400",
    text: "text-red-300",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.45)]",
  },
};

const icons: Record<Severity, JSX.Element> = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-300" />,
  info: <Info className="w-5 h-5 text-blue-300" />,
  warning: <TriangleAlert className="w-5 h-5 text-amber-300" />,
  error: <CircleAlert className="w-5 h-5 text-red-300" />,
};

export default function Alert({
  severity = "info",
  title,
  children,
  onClose,
  autoHideDuration, // no default value now
  closable = true,
  className = "",
}: AlertProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setOpen(true);
  }, [severity, title, children]);

  // ✅ Only auto-hide if user passes a duration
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
      <div className="flex-1 leading-relaxed">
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
