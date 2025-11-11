"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import data from "@/data/mock-data.json";

import { ChevronLeft, ChevronRight, Pause } from "lucide-react";
import { useState } from "react";

const HeroCarousal = () => {
  const banners = data.banners;
  const [swiperInstance, setSwiperInstance] = useState<any>(null);

  return (
    <div className="relative">
      <Swiper
        spaceBetween={30}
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
        className="hero-carousel aspect-[21/9]"
        onSwiper={setSwiperInstance}
      >
        {banners.map((banner, i) => (
          <SwiperSlide key={i} className="h-full">
            <div className="relative h-full px-4 sm:px-8">
              <Image
                fill
                sizes="100vw"
                src={banner["banner-img"]}
                alt={banner.title.text}
                priority={i === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div
                className="absolute inset-0 bg-black/10 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-20 grid grid-cols-12 h-full items-end p-[40px]">
                <div className="col-span-12 md:col-span-8">
                  <h1
                    className="text-2xl md:text-4xl font-bold font-orbitron"
                    style={
                      banner?.title?.color
                        ? { color: banner.title.color }
                        : undefined
                    }
                  >
                    {banner.title.text}
                  </h1>

                  <p
                    className="text-white/90 text-base md:text-xl leading-relaxed mt-[16px]"
                    style={
                      banner?.description?.color
                        ? { color: banner.description.color }
                        : undefined
                    }
                  >
                    {banner.description.text}
                  </p>

                  <div className="mt-4 sm:mt-8">
                    <button className="btn-primary">
                      {banner.button.text}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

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
