import React from "react";
import { AppDispatch } from "@/redux/store";
import { useDispatch } from "react-redux";

import { removeItemFromWishlist } from "@/redux/features/wishlist-slice";
import { addItemToCart } from "@/redux/features/cart-slice";

import Image from "next/image";
import Button from "../UI/Button";
import { ShoppingCart } from "lucide-react";

const SingleItem = ({ item }) => {
  return (
    <div className="flex border-t border-gray-3 py-5 px-7.5 gap-x-5">
      <div className="flex items-center justify-center rounded-[5px] bg-gray-2 max-w-[120px] min-h-[120px] w-full h-17.5">
        <Image
          width={200}
          height={200}
          src={item.imgs?.thumbnails[0]}
          alt="product"
        />
      </div>
      <div className="flex flex-col gap-y-2 w-full">
        <div className="flex justify-between">
          <h3 className="text-dark text-[14px] ease-out duration-200 hover:text-blue">
            <a href="#">{item.title}</a>
          </h3>
        </div>

        <div>
          <p className="text-dark text-lg font-semibold">
            <span className="text-sm">$</span>
            <span>{item.price}</span>
          </p>
        </div>

        <div className="flex flex-col  w-full gap-y-2">
          <div>
            <p className="text-xs text-gray-5">Shipping fee: $5.99</p>
          </div>
        </div>

        <div className="flex gap-x-2 justify-end">
          <Button variant="outlined">Buy now</Button>
          <Button>
            <ShoppingCart size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SingleItem;
