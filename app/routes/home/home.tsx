import type { Route } from "./+types/home";

import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import BookSwiper from "../../components/BookSwiper";

import { ChevronRight, Search } from "lucide-react";
import Book from "../../db/models/Book";
import NavigationFooter from "~/components/NavigationFooter";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home page" },
    { name: "description", content: "Welcome to the home page!" },
  ];
}

export async function loader() {
  const popularBooksRaw = await Book.find({
    ratingsCount: { $gte: 500 },
  })
    .sort({ ratingsCount: -1, rating: -1 })
    .limit(10)
    .lean();

  const popularBooks = popularBooksRaw.map((book) => ({
    ...book,
    id: book._id.toString(),
  }));

  const shortBooksRaw = await Book.find({
    pageCount: { $lte: 300 },
  })
    .sort({ ratingsCount: -1, rating: -1 })
    .limit(10)
    .lean();

  const shortBooks = shortBooksRaw.map((book) => ({
    ...book,
    id: book._id.toString(),
  }));

  const currentYear = new Date().getUTCFullYear();
  const startYear = currentYear - 9;

  const topDecadeBooksRaw = await Book.find({
    releaseYear: { $gte: startYear, $lte: currentYear },
  })
    .sort({ ratingsCount: -1, rating: -1 })
    .limit(10)
    .lean();

  const topDecadeBooks = topDecadeBooksRaw.map((book) => ({
    ...book,
    id: book._id.toString(),
  }));

  return { popularBooks, shortBooks, topDecadeBooks };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { popularBooks, shortBooks, topDecadeBooks } = loaderData;

  return (
    <>
      <div className="my-2 w-full">
        <Link
          to="/home/search"
          aria-label="Go to search page"
          className="flex w-full items-center justify-between rounded-xl border-2 border-primary-brown bg-secondary-grey-1 px-4 py-2.5 text-base text-black/45 transition-colors hover:bg-primary-brown/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-brown"
        >
          <span>Search...</span>
          <Search size={20} className="text-primary-brown" />
        </Link>
      </div>

      <div className="flex flex-col gap-8">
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
          <div className="flex justify-between py-2">
            <h2 className="font-sans font-semibold text-xl">Popular</h2>
            <Link className="flex gap-1" to="/home/books/popular">
              More <ChevronRight />
            </Link>
          </div>

          <BookSwiper books={popularBooks} />
        </section>

        <section>
          <div className="flex justify-between py-2">
            <h2 className="font-sans font-semibold text-xl">Short Escapes</h2>
            <Link className="flex gap-1" to="/home/books/short">
              More <ChevronRight />
            </Link>
          </div>
          <BookSwiper books={shortBooks} />
        </section>

        <section>
          <div className="flex justify-between py-2">
            <h2 className="font-sans font-semibold text-xl">
              Top 10 of the Decade
            </h2>
            <Link className="flex gap-1" to="/home/books/top">
              More <ChevronRight />
            </Link>
          </div>
          <BookSwiper books={topDecadeBooks} />
        </section>
      </div>

      <NavigationFooter />
    </>
  );
}

function PosterSwiper() {
  return (
    <Swiper
      modules={[Autoplay, Pagination, A11y]}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      spaceBetween={16}
      slidesPerView={1}
      pagination={{ clickable: true }}
      a11y={true}
      className="poster-swiper"
    >
      <SwiperSlide>
        <img src="/posters/winter-poster.png" alt="Winter Poster" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/posters/challenge-poster.png" alt="Challenge Poster" />
      </SwiperSlide>
      <SwiperSlide>
        <img src="/posters/community-poster.png" alt="Community Poster" />
      </SwiperSlide>
    </Swiper>
  );
}
