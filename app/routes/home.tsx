import type { Route } from "./+types/home";

import { Form } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home page" },
    { name: "description", content: "Welcome to the home page!" },
  ];
}

export default function Home() {
  return (
    <main>
      <Form>
        <input type="text" name="search" id="search" placeholder="Search..." />
      </Form>
      <section>
        <h2>Discover</h2>
        <PosterSwiper />
      </section>
    </main>
  );
}

function PosterSwiper() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      spaceBetween={16}
      slidesPerView={1}
      pagination={{ clickable: true }}
    >
      <SwiperSlide>
        <img src="/winter-poster.png" alt="Winter Poster" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/challenge-poster.png" alt="Challenge Poster" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/community-poster.png" alt="Community Poster" />
      </SwiperSlide>
    </Swiper>
  );
}
