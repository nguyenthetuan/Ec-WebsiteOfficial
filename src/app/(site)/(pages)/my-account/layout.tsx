"use client";

import React from "react";
import Image from "next/image";
import Breadcrumb from "@/components/Common/Breadcrumb";
import {
  Download,
  Heart,
  House,
  LayoutDashboard,
  ShoppingBasket,
  User,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const Layout = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const tabs = [
    {
      name: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard />,
      path: "/my-account",
    },
    {
      name: "orders",
      label: "Orders",
      icon: <ShoppingBasket />,
      path: "/my-account/orders",
    },
    {
      name: "wishlists",
      label: "Wishlists",
      icon: <Heart />,
      path: "/my-account/wishlists",
    },
    {
      name: "downloads",
      label: "Downloads",
      icon: <Download />,
      path: "/my-account/downloads",
    },
    {
      name: "addresses",
      label: "Addresses",
      icon: <House />,
      path: "/my-account/addresses",
    },
    {
      name: "account-details",
      label: "Account Details",
      icon: <User />,
      path: "/my-account/account-details",
    },
  ];

  const isActive = (path: string) => pathname === path;

  const handleClick = (path: string) => {
    router.push(path);
  };

  return (
    <>
      <Breadcrumb title={"My Account"} pages={["my account"]} />

      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="container">
          <div className="flex flex-col xl:flex-row gap-7.5">
            {/* <!--== user dashboard menu start ==--> */}
            <div className="xl:max-w-[370px] w-full bg-white rounded-xl shadow-1">
              <div className="flex xl:flex-col">
                <div className="hidden lg:flex flex-wrap items-center gap-5 py-6 px-4 sm:px-7.5 xl:px-9 border-r xl:border-r-0 xl:border-b border-gray-3">
                  <div className="max-w-[64px] w-full h-16 rounded-full overflow-hidden">
                    <Image
                      src="/images/users/user-04.jpg"
                      alt="user"
                      width={64}
                      height={64}
                    />
                  </div>

                  <div>
                    <p className="font-medium text-dark mb-0.5">
                      James Septimus
                    </p>
                    <p className="text-custom-xs">Member Since Sep 2020</p>
                  </div>
                </div>

                <div className="p-4 sm:p-7.5 xl:p-9">
                  <div className="flex flex-wrap xl:flex-nowrap xl:flex-col gap-4">
                    {tabs.map((tab) => (
                      <button
                        key={tab.name}
                        onClick={() => handleClick(tab.path)}
                        className={`flex items-center rounded-md gap-2.5 py-3 px-4.5 ease-out duration-200 hover:bg-blue hover:text-white ${
                          isActive(tab.path)
                            ? "text-white bg-blue"
                            : "text-dark-2 bg-gray-1"
                        }`}
                      >
                        {/* Replace with your actual SVG icons — keeping <Heart /> for Wishlists */}
                        {tab.icon}
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full bg-white rounded-xl shadow-1 py-9.5 px-4 sm:px-7.5 xl:px-10">
              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Layout;
