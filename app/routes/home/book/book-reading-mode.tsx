import { ChevronLeft, MessageCircle, Play } from "lucide-react";
import { Form, Link, redirect, useNavigate } from "react-router";
import BookModel from "~/db/models/Book";
import type { Route } from "./+types/book-reading-mode";
import { requireUser } from "~/services/auth.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Book reading mode page" },
    { name: "description", content: "Welcome to the book reading mode page!" },
  ];
}

export async function loader({ params, request }: Route.LoaderArgs) {
  try {
    const user = await requireUser(request);
    const book = await BookModel.findById(params.bookId).lean();

    if (!book) {
      throw new Response("Book not found", { status: 404 });
    }

    console.log("book id value:" + book._id);

    return {
      user: {
        ...user,
        id: user._id.toString(),
      },
      book: {
        ...book,
        id: book._id.toString(),
      },
    };
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function BookReadingMode({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const { user, book } = loaderData;

  const ownsBook = user.ownedBooks?.includes(book.id);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="cursor-pointer"
        >
          <ChevronLeft />
        </button>
        {ownsBook && (
          <Link
            to="/finish-reading"
            className="cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors px-4 py-2"
          >
            Finish
          </Link>
        )}
      </div>
      <div className="flex flex-col gap-4 text-center mb-8">
        <div>
          <h1 className="font-bold text-xl">Welcome to reading mode</h1>
          <p className="text-sm">
            Here can you add books to your collection and track the reading
            details of your books
          </p>
        </div>
        <Form method="post" action="/profile/save-book">
          <input type="hidden" name="bookId" value={book.id} />
          <button
            type="submit"
            className="cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors px-4 py-2"
          >
            Add book
          </button>
        </Form>
      </div>
      <section className="flex flex-col items-center pb-4">
        <img
          src={book.coverImage?.url || "https://placehold.net/400x600.png"}
          alt={`Cover of ${book.title}`}
          className="w-44 h-64 object-cover rounded-md shadow-sm"
        />

        <h1 className="mt-4 text-4xl font-serif leading-tight text-center">
          {book.title}
        </h1>

        <p
          className={`text-sm text-center ${user.ownedBooks?.includes(book.id) ? "text-green-600 bg-green-100 p-2 rounded-md" : "text-red-600 bg-red-100 p-2 rounded-md"}`}
        >
          {user.ownedBooks?.includes(book.id)
            ? "You own this book"
            : "You don't own this book yet"}
        </p>

        {ownsBook ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/chat/${book.id}`}
              aria-label="Chat about this book"
              className="inline-flex min-w-28 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-primary-brown bg-white px-5 py-4 text-sm font-semibold text-black shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary-brown hover:text-white"
            >
              <MessageCircle aria-hidden="true" />
              <span>Chat</span>
            </Link>
            <Link
              to={`/chat/${book.id}`}
              aria-label="Play this book"
              className="inline-flex min-w-28 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-primary-brown bg-white px-5 py-4 text-sm font-semibold text-black shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary-brown hover:text-white"
            >
              <Play aria-hidden="true" />
              <span>Play</span>
            </Link>

            <Form method="post" action="/book/:bookId/add-note">
              <textarea
                name="note"
                placeholder="Add a note about this book..."
                className="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors px-4 py-2 mt-2"
              >
                Add Note
              </button>
            </Form>
          </div>
        ) : (
          <p className="text-sm text-center text-gray-500 mt-2">
            Add this book to your collection to unlock chat and play features
          </p>
        )}
      </section>
    </>
  );
}
