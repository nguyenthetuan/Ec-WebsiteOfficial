"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import data from "@/data/mock-data.json";

import { ChevronLeft, ChevronRight, Pause } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const HeroCarousal = () => {
  const banners = data.banners;
  const [swiperInstance, setSwiperInstance] = useState<any>(null);
  const router = useRouter();

  return (
    <div className="relative">
      <Swiper
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        className="hero-carousel aspect-[2/1] md:aspect-[21/9] h-full"
        onSwiper={setSwiperInstance}
      >
        {banners.map((banner, i) => (
          <SwiperSlide key={i} className="h-full">
            <div
              className="relative h-full bg-cover bg-center px-4 sm:px-8 before:absolute before:inset-0 before:bg-gradient-to-r before:from-black/60 before:to-transparent"
              style={{ backgroundImage: `url(${banner["banner-img"]})` }}
            >
              {/* Overlay */}
              <div
                className="absolute inset-0 bg-black/10 z-10 pointer-events-none"
                aria-hidden="true"
              />

              {/* Content */}
              <div className="relative z-20 grid grid-cols-12 h-full md:items-end p-2 md:p-[40px]">
                <div className="col-span-12 md:col-span-8">
                  <h1
                    className="text-lg md:text-4xl font-bold font-orbitron"
                    style={
                      banner?.title?.color
                        ? { color: banner.title.color }
                        : undefined
                    }
                  >
                    {banner.title.text}
                  </h1>

                  <p
                    className="text-white/90 text-xs md:text-xl md:leading-relaxed mt-1 md:mt-4"
                    style={
                      banner?.description?.color
                        ? { color: banner.description.color }
                        : undefined
                    }
                  >
                    {banner.description.text}
                  </p>

                  <div className="mt-2 sm:mt-8">
                    <button
                      className="btn-primary"
                      onClick={() =>
                        router.push(`/search?nameSearch=${banner.keyword}`)
                      }
                    >
                      {banner.button.text}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons */}
      <div className="flex gap-x-2 absolute bottom-3 sm:bottom-5 right-3 sm:right-5 z-30">
        <button
          className="swiper-btn"
          onClick={() => swiperInstance?.slidePrev()}
        >
          <ChevronLeft />
        </button>
        <button
          className="swiper-btn"
          onClick={() => swiperInstance?.slideNext()}
        >
          <ChevronRight />
        </button>
        <div className="hidden md:block">
          <button
            className="swiper-btn"
            onClick={() => {
              if (swiperInstance?.autoplay?.running) {
                swiperInstance.autoplay.stop();
              } else {
                swiperInstance?.autoplay?.start();
              }
            }}
          >
            <Pause />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousal;
