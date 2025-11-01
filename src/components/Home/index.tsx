import React from "react";
import Hero from "./Hero";

import MainSearchInput from "./MainSearchInput";
import ScrollToProducts from "./ScrollToProducts.tsx";
import Market from "./Market";
import Promotion from "./Promotion";
import FCMNotificationToast from "../Notification/FCMNotificationToast";

const Home = () => {
  const markets = ["Rakuten", "Yahoo"];
  return (
    <main>
      <div className="min-h-screen">
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto">
            <Hero />
            <MainSearchInput />
            <FCMNotificationToast />
            <ScrollToProducts />
          </div>
        </div>
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black w-full">
          <div className="max-w-[1150px] px-6 py-12 mx-auto">
            {markets?.map((name, index) => {
              return <Market market={name} key={`${index}-market`} />;
            })}
          </div>
        </div>
        <div>
          <Promotion />
        </div>
      </div>
    </main>
  );
};

export default Home;