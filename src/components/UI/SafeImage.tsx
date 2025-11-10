"use client";
import Image from "next/image";
import { useState } from "react";

export default function SafeImage({
  src,
  alt,
  ...props
}: {
  src?: string | null;
  alt?: string;
  [key: string]: any;
}) {
  const [imgSrc, setImgSrc] = useState(
    src && src.startsWith("http") ? src : "/images/no-photo.png"
  );

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt || "Product Image"}
      onError={() => setImgSrc("/images/no-photo.png")}
    />
  );
}
