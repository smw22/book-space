import Book from "../../db/models/Book";
import BookCard from "../../components/BookCard";
import HomeHeader from "../../components/Homeheader";
import type { Route } from "./+types/popular-books";
import { requireUser } from "~/services/auth.server";
import { redirect, useOutletContext } from "react-router";
import type { AppLayoutContext } from "../../types/save-context";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Popular Books page" },
    { name: "description", content: "Welcome to the popular books page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  try {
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
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function PopularBooks({ loaderData }: Route.ComponentProps) {
  const { popularBooks } = loaderData;
  const { savedBooksIds } = useOutletContext<AppLayoutContext>();
  // NOTE - new Set creates a collection of unique values, so we can easily check if a book is saved or not by checking if the book id is in the set
  // STUDY - quite efficient way (never used it) I have to read the complete docs
  const savedSet = new Set(savedBooksIds);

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
                    url: "https://placehold.net/400x600.png",
                  }
            }
            isSaved={savedSet.has(book.id)}
          />
        ))}
      </div>
    </>
  );
}
