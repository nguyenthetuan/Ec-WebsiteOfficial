type Variant = "contained" | "outlined" | "text";
type Color = "primary" | "secondary" | "success" | "danger" | "neutral";
type Size = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  color?: Color;
  size?: Size;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const sizeMap: Record<Size, string> = {
  sm: "text-sm py-1 px-3 rounded-md",
  md: "text-base py-2 px-4 rounded-md",
  lg: "text-lg py-3 px-6 rounded-lg",
};

const base =
  "inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

const colorStyles: Record<Variant, Record<Color, string>> = {
  contained: {
    primary: "bg-blue text-white hover:bg-blue-dark focus:ring-blue-300",
    secondary:
      "bg-slate-600 text-white hover:bg-slate-700 focus:ring-slate-300",
    success: "bg-green text-white hover:bg-green-dark focus:ring-emerald-300",
    danger: "bg-red text-white hover:bg-red-dark focus:ring-red-300",
    neutral: "bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-300",
  },
  outlined: {
    primary:
      "border border-blue text-blue hover:bg-blue-50 focus:ring-blue-300",
    secondary:
      "border border-slate-600 text-slate-600 hover:bg-slate-50 focus:ring-slate-300",
    success:
      "border border-green text-green hover:bg-green-50 focus:ring-emerald-300",
    danger: "border border-red text-red hover:bg-red-50 focus:ring-red-300",
    neutral:
      "border border-gray-600 text-gray-600 hover:bg-gray-50 focus:ring-gray-300",
  },
  text: {
    primary: "text-blue hover:bg-blue-50 focus:ring-blue-300",
    secondary: "text-slate-600 hover:bg-slate-50 focus:ring-slate-300",
    success: "text-green hover:bg-green-light focus:ring-emerald-300",
    danger: "text-red hover:bg-red-50 focus:ring-red-300",
    neutral: "text-gray-600 hover:bg-gray-50 focus:ring-gray-300",
  },
};

export default function Button({
  children,
  variant = "contained",
  color = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  startIcon,
  endIcon,
  className,
  ...props
}: ButtonProps) {
  const disabledCls = disabled
    ? "opacity-50 cursor-not-allowed pointer-events-none"
    : "";

  const classes = cn(
    base,
    sizeMap[size],
    colorStyles[variant][color],
    disabledCls,
    fullWidth ? "w-full" : "w-auto",
    className
  );

  return (
    <button className={classes} disabled={disabled} {...props}>
      {/* icon spacing */}
      {startIcon && (
        <span className="mr-2 inline-flex items-center">{startIcon}</span>
      )}
      <span>{children}</span>
      {endIcon && (
        <span className="ml-2 inline-flex items-center">{endIcon}</span>
      )}
    </button>
  );
}
