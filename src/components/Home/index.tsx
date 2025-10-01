import React from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import Market from "./Market";
import PromoBanner from "./PromoBanner";
import BestSeller from "./BestSeller";
import CounDown from "./Countdown";
import Testimonials from "./Testimonials";
import Newsletter from "../Common/Newsletter";

const Home = () => {
  const markets = ["Rakuten", "Yahoo"];
  return (
    <main>
      <Hero />
      <Categories />
      {markets?.map((name, index) => {
        return <Market searchParams={{ name }} key={`${index}-market`} />;
      })}
      <PromoBanner />
      <BestSeller />
      <CounDown />
      <Testimonials />
      <Newsletter />
    </main>
  );
};

export default Home;
