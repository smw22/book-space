import Book from "../../db/models/Book";
import BookCard from "../../components/BookCard";
import HomeHeader from "../../components/Homeheader";
import type { Route } from "./+types/top-books";
import { requireUser } from "~/services/auth.server";
import { redirect, useOutletContext } from "react-router";
import type { AppLayoutContext } from "~/types/save-context";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Top Books page" },
    { name: "description", content: "Welcome to the top books page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  try {
    await requireUser(request);
    const currentYear = new Date().getUTCFullYear();
    const startYear = currentYear - 9;

    const topDecadeBooks = await Book.find({
      releaseYear: { $gte: startYear, $lte: currentYear },
    })
      .sort({ rating: -1 })
      .limit(10)
      .lean();

    return {
      topDecadeBooks: topDecadeBooks.map((book) => ({
        ...book,
        id: book._id.toString(),
      })),
    };
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function TopDecadeBooks({ loaderData }: Route.ComponentProps) {
  const { topDecadeBooks } = loaderData;
  const { savedBooksIds } = useOutletContext<AppLayoutContext>();
  const savedSet = new Set(savedBooksIds);

  return (
    <>
      <HomeHeader title="Top 10 of the Decade" />
      <div className="flex flex-col items-center">
        {topDecadeBooks.map((book, index) => (
          <div className="w-full">
            <h2 className="px-4 font-semibold text-xl">#{index + 1}</h2>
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
                      url: "https://placehold.net/400x600.png",
                    }
              }
              isSaved={savedSet.has(book.id)}
            />
          </div>
        ))}
      </div>
    </>
  );
}
