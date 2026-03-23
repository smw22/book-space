import Book from "../db/models/Book";
import BookCard from "../components/BookCard";
import HomeHeader from "../components/Homeheader";
import type { Route } from "./+types/top-books";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Top Books page" },
    { name: "description", content: "Welcome to the top books page!" },
  ];
}

export async function loader() {
  const topDecadeBooks = await Book.find({
    releaseYear: { $gte: 2016, $lte: 2026 },
  })
    .sort({ rating: -1 })
    .limit(10)
    .lean();

  return { topDecadeBooks };
}

export default function TopDecadeBooks({ loaderData }: Route.ComponentProps) {
  const { topDecadeBooks } = loaderData;

  return (
    <>
      <HomeHeader title="Top 10 of the Decade" />
      <main className="flex flex-col items-center max-w-5xl mx-auto md:shadow-lg">
        {topDecadeBooks.map((book) => (
          <BookCard
            key={book._id}
            title={book.title}
            author={book.author[0]}
            rating={book.rating}
            coverImage={
              book.coverImage?.url
                ? { url: book.coverImage.url }
                : {
                    url: "https://www.viboitaly.com/images/placeholder-a_1727794775.jpg",
                  }
            }
            isSaved={false}
          />
        ))}
      </main>
    </>
  );
}
