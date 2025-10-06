"use client";

interface SkeletonProps {
  width: string | number;
  height: string | number;
  className?: string;
  rounded?: boolean;
}

const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  className,
  rounded = false,
}) => {
  return (
    <div
      className={`relative overflow-hidden bg-gray-700 ${className} ${
        rounded && "rounded-md"
      }`}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
      }}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
};

export default Skeleton;
