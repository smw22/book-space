import { Link } from "react-router";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";

type BookType = {
  id: string;
  title: string;
  slug: string;
  coverImage?: { url: string } | null;
  rating: number;
  ratingsCount: number;
};

export default function BookSwiper({ books }: { books: BookType[] }) {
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
            to={`/home/book/${book.id}`}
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
