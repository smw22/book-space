import { ChevronLeft, Info, MessageCircle, Play } from "lucide-react";
import { Form, Link, redirect, useFetcher, useNavigate } from "react-router";
import BookModel from "~/db/models/Book";
import type { Route } from "./+types/book-reading-mode";
import { requireUser } from "~/services/auth.server";
import User from "~/db/models/User";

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

    const userData = await User.findById(user._id)
      .select(["ownedBooks"])
      .lean();
    const isOwned =
      userData?.ownedBooks?.some(
        (ownedBookId) => ownedBookId.toString() === book._id.toString(),
      ) ?? false;

    return {
      user: {
        id: user._id.toString(),
      },
      book: {
        ...book,
        id: book._id.toString(),
      },
      ownsBook: isOwned,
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
  const fetcher = useFetcher();

  const { user, book, ownsBook } = loaderData;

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
        <div className="flex items-center gap-2">
          {ownsBook && (
            <Link
              to="/finish-reading"
              className="cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors px-4 py-2"
            >
              Finish
            </Link>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-4 text-center mb-8">
        {ownsBook ? (
          <h1 className="font-bold text-xl">Reading mode</h1>
        ) : (
          <div>
            <h1 className="font-bold text-xl">Welcome to reading mode</h1>
            <p className="text-sm">
              Here can you add books to your collection and track the reading
              details of your books
            </p>
          </div>
        )}

        {!ownsBook && (
          <fetcher.Form method="post" action="/profile/add-book">
            <input type="hidden" name="bookId" value={book.id} />
            <button
              type="submit"
              className="cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors px-4 py-2"
            >
              Add book
            </button>
          </fetcher.Form>
        )}
      </div>
      <section className="flex flex-col items-center pb-4">
        <div className="relative inline-block">
          <img
            src={book.coverImage?.url || "https://placehold.net/400x600.png"}
            alt={`Cover of ${book.title}`}
            className="w-44 h-64 object-cover rounded-md shadow-sm"
          />
          <span
            className={`absolute -top-3 -right-3 text-xs font-semibold ${ownsBook ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100"} px-3 py-1 rounded-full shadow-sm`}
          >
            {ownsBook ? "Owned" : "Not owned"}
          </span>
        </div>

        <h1 className="mt-4 text-4xl font-serif leading-tight text-center">
          {book.title}
        </h1>

        {ownsBook ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <div className="flex gap-2 w-full sm:w-auto">
              <Link
                to={`/chat/${book.id}`}
                className="w-full flex items-center justify-center gap-2 border-2 border-primary-brown text-primary-brown px-4 py-2 rounded-lg text-center"
              >
                Book Chat <MessageCircle aria-hidden="true" />
              </Link>
              <Link
                to={`/home/book/${book.id}`}
                className="w-full flex items-center justify-center gap-2 bg-primary-brown text-white px-4 py-2 rounded-lg text-center"
              >
                Book Details <Info aria-hidden="true" />
              </Link>
            </div>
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
          <p className="text-sm text-center text-gray-500 mt-20">
            Add this book to your collection to start a reading session
          </p>
        )}
      </section>
    </>
  );
}
