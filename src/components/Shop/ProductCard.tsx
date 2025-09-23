import type { Product } from "@/types/product";
import Image from "next/image";

export const ProductCard = ({ item }: { item: Product }) => {
  return (
    <div>
      <div>
        <Image src={item.imgs.previews[0]} alt="" width={200} height={200} />
      </div>
    </div>
  );
};
