import type { Route } from "./+types/home";

import { Form, Link, Outlet } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  A11y,
  Scrollbar,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";

import Book from "../db/models/Book";

type BookType = {
  id: string;
  title: string;
  slug: string;
  coverImage?: { url: string } | null;
  rating: number;
  ratingsCount: number;
};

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
    <main className="mx-auto max-w-5xl p-4 shadow-lg">
      <Form>
        <input type="text" name="search" id="search" placeholder="Search..." />
      </Form>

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
            <Link to="/popular-books">More &rsaquo;</Link>
          </div>

          <BookSwiper books={popularBooks} />
        </section>

        <section>
          <div className="flex justify-between py-2">
            <h2 className="font-sans font-semibold text-xl">Short Escapes</h2>
            <Link to="/short-books">More &rsaquo;</Link>
          </div>
          <BookSwiper books={shortBooks} />
        </section>

        <section>
          <div className="flex justify-between py-2">
            <h2 className="font-sans font-semibold text-xl">
              Top 10 of the Decade
            </h2>
            <Link to="/top-books">More &rsaquo;</Link>
          </div>
          <BookSwiper books={topDecadeBooks} />
        </section>
      </div>
      <Outlet />
    </main>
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

function BookSwiper({ books }: { books: BookType[] }) {
  return (
    <Swiper
      modules={[Navigation, A11y, Scrollbar]}
      spaceBetween={16}
      slidesPerView={3}
      navigation={true}
      a11y={true}
      scrollbar={{ hide: true }}
      className="book-swiper"
    >
      {books.map((book) => (
        <SwiperSlide key={book.id}>
          <Link
            to={`book/${book.id}`}
            className="w-full aspect-2/3 overflow-hidden"
          >
            <div className="w-full aspect-2/3 overflow-hidden mb-1">
              <img
                src={
                  book.coverImage?.url ||
                  "https://www.viboitaly.com/images/placeholder-a_1727794775.jpg"
                }
                alt={`${book.title} cover`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
              />
            </div>
            <h3 className="font-serif text-lg leading-6 line-clamp-2">
              {book.title}
            </h3>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
