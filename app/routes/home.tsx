import type { Route } from "./+types/home";

import { Form, Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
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
    <main className="mx-auto max-w-5xl p-4">
      <Form>
        <input type="text" name="search" id="search" placeholder="Search..." />
      </Form>
      <section>
        <h2 className="font-sans font-semibold text-xl">Discover</h2>
        <PosterSwiper />
      </section>

      {/* TODO - Add this section when I add auth and a reading array of books in each user */}
      {/* <section>
        <h2 className="font-sans font-semibold text-xl">Currently Reading</h2>
        <Link to="/currently-reading-books">More &rsaquo;</Link>
      </section> */}

      {/* TODO - Add this section when I add auth and book preferences in each user */}
      {/* <section>
        <h2 className="font-sans font-semibold text-xl">Recommended</h2>
        <Link to="/recommended-books">More &rsaquo;</Link>
      </section> */}

      <section>
        <h2 className="font-sans font-semibold text-xl">Popular</h2>
        <Link to="/popular-books">More &rsaquo;</Link>
      </section>

      <section>
        <h2 className="font-sans font-semibold text-xl">Short Escapes</h2>
        <Link to="/short-escapes-books">More &rsaquo;</Link>
      </section>

      <section>
        <h2 className="font-sans font-semibold text-xl">
          Top 10 of the Decade
        </h2>
        <Link to="/top10-books">More &rsaquo;</Link>
      </section>
    </main>
  );
}

function PosterSwiper() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      spaceBetween={16}
      slidesPerView={1}
      pagination={{ clickable: true }}
      className="poster-swiper"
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

function BookSwiper() {
  return (
    <Swiper
      modules={[Navigation]}
      spaceBetween={16}
      slidesPerView={1}
      navigation={true}
      className="book-swiper"
    >
      <SwiperSlide>book 1</SwiperSlide>
      <SwiperSlide>book 2</SwiperSlide>
      <SwiperSlide>book 3</SwiperSlide>
    </Swiper>
  );
}
