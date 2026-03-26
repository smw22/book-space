import Book from "../../db/models/Book";
import BookCard from "../../components/BookCard";
import HomeHeader from "../../components/Homeheader";
import type { Route } from "./+types/book-genre";
import { requireUser } from "~/services/auth.server";
import { redirect, useOutletContext } from "react-router";
import type { AppLayoutContext } from "~/types/save-context";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Genre books page" },
    { name: "description", content: "Welcome to the genre books page!" },
  ];
}

export async function loader({ params, request }: Route.LoaderArgs) {
  try {
    await requireUser(request);

    const genreType = params.genreType;

    if (!genreType) {
      throw new Response("Genre not found", { status: 400 });
    }

    const books = await Book.find({
      genres: { $elemMatch: { $regex: `^${genreType}$`, $options: "i" } },
    })
      .limit(15)
      .lean();

    return {
      books: books.map((book) => ({
        ...book,
        id: book._id.toString(),
      })),
      genreType,
    };
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function BookGenre({ loaderData }: Route.ComponentProps) {
  const { books, genreType } = loaderData;
  const { savedBooksIds } = useOutletContext<AppLayoutContext>();
  const savedSet = new Set(savedBooksIds);

  return (
    <>
      <HomeHeader title={genreType} />
      <div className="flex flex-col items-center">
        {books.map((book) => (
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
