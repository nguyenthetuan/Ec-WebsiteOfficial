"use client";
import React from "react";

import { Product } from "@/types/product";
import Link from "next/link";
import Image from "next/image";

const SingleListItem = ({ item }: { item: Product }) => {
  return (
    <div className="group rounded-lg bg-white shadow-1 ">
      <div className="flex">
        <div className="shadow-list relative overflow-hidden flex items-center justify-center max-w-[160px] h-[160px] w-full p-4">
          <Image src={item.ImageUrl} alt="" width={250} height={250} />
        </div>

        <div className="w-full flex flex-col gap-5  py-5 px-4 sm:px-7.5 lg:pl-11 lg:pr-12">
          <div>
            <h3 className="font-medium text-dark hover:text-blue hover:underline mb-1.5">
              <Link href={`/product/${item.ID}`}>{item.Name}</Link>
            </h3>

            <span className="flex items-center gap-2 font-medium text-lg">
              <span className="text-dark">¥{item.Price}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleListItem;
