"use client";

import { CircleAlert, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import React, { JSX, useEffect, useState } from "react";

type Severity = "success" | "info" | "warning" | "error";
type Variant = "outlined" | "filled";

interface AlertProps {
  severity?: Severity;
  variant?: Variant; // new
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  autoHideDuration?: number;
  closable?: boolean;
  className?: string;
}

const outlinedColors: Record<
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

const filledColors: Record<
  Severity,
  { base: string; text: string; glow: string }
> = {
  success: {
    base: "bg-emerald-500",
    text: "text-white",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.45)]",
  },
  info: {
    base: "bg-blue-500",
    text: "text-white",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.45)]",
  },
  warning: {
    base: "bg-amber-500",
    text: "text-black",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.45)]",
  },
  error: {
    base: "bg-red-500",
    text: "text-white",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.45)]",
  },
};

const icons: Record<Severity, JSX.Element> = {
  success: <CheckCircle2 className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
  warning: <TriangleAlert className="w-5 h-5" />,
  error: <CircleAlert className="w-5 h-5" />,
};

export default function Alert({
  severity = "info",
  variant = "filled",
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

  const color =
    variant === "outlined" ? outlinedColors[severity] : filledColors[severity];

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-xl backdrop-blur-md transition-all
      ${color.base} ${color.glow}
      ${
        variant === "outlined"
          ? `${color.text} border ${outlinedColors[severity].border}`
          : `${color.text}`
      }
      ${className}`}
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
          className={`transition text-sm font-bold ${
            variant === "filled"
              ? "text-white/80 hover:text-white"
              : "text-white/70 hover:text-white"
          }`}
        >
          ✕
        </button>
      )}
    </div>
  );
}
