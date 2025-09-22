import React from "react";
import clsx from "clsx";

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: "primary" | "secondary" | "success" | "danger" | "neutral";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

const colorClasses: Record<NonNullable<IconButtonProps["color"]>, string> = {
  primary: "text-blue hover:bg-blue/10",
  secondary: "text-purple-600 hover:bg-purple-100",
  success: "text-green-600 hover:bg-green-100",
  danger: "text-red-600 hover:bg-red-100",
  neutral: "text-gray-600 hover:bg-gray-200",
};

const sizeClasses: Record<NonNullable<IconButtonProps["size"]>, string> = {
  sm: "p-1 text-sm",
  md: "p-2 text-base",
  lg: "p-3 text-lg",
};

export default function IconButton({
  children,
  color = "primary",
  size = "md",
  disabled = false,
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-full transition-colors duration-200",
        colorClasses[color],
        sizeClasses[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
