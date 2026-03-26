import Book from "../../db/models/Book";
import BookCard from "../../components/BookCard";
import HomeHeader from "../../components/Homeheader";
import type { Route } from "./+types/short-books";
import { requireUser } from "~/services/auth.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Short Books page" },
    { name: "description", content: "Welcome to the short books page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireUser(request);

  const shortBooks = await Book.find({
    pageCount: { $lte: 300 },
  })
    .limit(15)
    .lean();

  return {
    shortBooks: shortBooks.map((book) => ({
      ...book,
      id: book._id.toString(),
    })),
  };
}

export default function ShortBooks({ loaderData }: Route.ComponentProps) {
  const { shortBooks } = loaderData;

  return (
    <>
      <HomeHeader title="Short Escapes" />
      <div className="flex flex-col items-center">
        {shortBooks.map((book) => (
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
