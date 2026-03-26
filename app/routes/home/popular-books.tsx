import Book from "../../db/models/Book";
import BookCard from "../../components/BookCard";
import HomeHeader from "../../components/Homeheader";
import type { Route } from "./+types/popular-books";
import { requireUser } from "~/services/auth.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Popular Books page" },
    { name: "description", content: "Welcome to the popular books page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireUser(request);

  const popularBooks = await Book.find({
    ratingsCount: { $gte: 500 },
  })
    .sort({ ratingsCount: -1, rating: -1 })
    .limit(15)
    .lean();

  return {
    popularBooks: popularBooks.map((book) => ({
      ...book,
      id: book._id.toString(),
    })),
  };
}

export default function PopularBooks({ loaderData }: Route.ComponentProps) {
  const { popularBooks } = loaderData;

  return (
    <>
      <HomeHeader title="Popular" />
      <div className="flex flex-col items-center">
        {popularBooks.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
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
      </div>
    </>
  );
}
