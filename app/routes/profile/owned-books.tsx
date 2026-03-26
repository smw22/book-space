import HomeHeader from "~/components/Homeheader";
import { requireOwner } from "~/services/auth.server";
import type { Route } from "./+types/owned-books";
import Book from "~/db/models/Book";
import { redirect, useOutletContext } from "react-router";
import BookCard from "~/components/BookCard";
import User from "~/db/models/User";
import type { AppLayoutContext } from "~/types/save-context";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Owned Books" },
    { name: "description", content: "View your owned books." },
  ];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  try {
    await requireOwner(request, params);

    const userOwnedBooks = await User.findById(params.userId)
      .select("ownedBooks")
      .lean();

    const ownedBooks = await Book.find({
      _id: { $in: userOwnedBooks?.ownedBooks },
    })
      .limit(15)
      .lean();

    return {
      ownedBooks: ownedBooks.map((book) => ({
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

export default function OwnedBooks({ loaderData }: Route.ComponentProps) {
  const { ownedBooks } = loaderData;
  const { savedBooksIds } = useOutletContext<AppLayoutContext>();
  const savedSet = new Set(savedBooksIds);

  return (
    <>
      <HomeHeader title="My Books" />
      {ownedBooks.length === 0 && (
        <div className="mx-auto mt-16 max-w-md rounded-lg p-6 text-center">
          <h2 className="mb-4 text-xl">No owned books yet.</h2>
          <p className="text-sm text-black/70">
            Start by adding some books to your collection!
          </p>
        </div>
      )}
      <div className="flex flex-col items-center">
        {ownedBooks.map((book) => (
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
