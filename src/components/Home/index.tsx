import React from "react";
import Hero from "./Hero";

import MainSearchInput from "./MainSearchInput";

const Home = () => {
  const markets = ["Rakuten", "Yahoo"];
  return (
    <main>
      <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-black min-h-screen ">
        <div className="w-full max-w-[1150px] px-6 pt-12 mx-auto">
          <Hero />
          <MainSearchInput />
        </div>
      </div>
    </main>
  );
};

export default Home;
