import { Link, useNavigate } from "react-router";
import type { Route } from "./+types/book";
import BookModel from "../db/models/Book";

export async function loader({ params }: Route.LoaderArgs) {
  const book = await BookModel.findById(params.bookId).lean();

  if (!book) {
    throw new Response("Book not found", { status: 404 });
  }

  const isSaved = false;

  return {
    book: {
      ...book,
      id: book._id.toString(),
    },
    isSaved,
  };
}

export default function Book({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const { book, isSaved } = loaderData;

  return (
    <main className="max-w-5xl mx-auto md:shadow-lg">
      <div className="flex flex-col items-center max-w-3xl mx-auto">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="text-2xl px-2 cursor-pointer"
            aria-label="Go back"
          >
            &lsaquo;
          </button>
          <button
            className="text-lg px-2 cursor-pointer"
            aria-label={isSaved ? "Remove from saved" : "Save book"}
          >
            {isSaved ? "♥" : "♡"}
          </button>
        </div>
        <div>
          <img
            src={
              book.coverImage?.url ||
              "https://www.viboitaly.com/images/placeholder-a_1727794775.jpg"
            }
            alt={`Cover of ${book.title}`}
          />
          <h1>{book.title}</h1>
          <p>by {book.author}</p>
          <div>
            <Link
              to={`/reading-mode/${book.id}`}
              className="mt-auto w-fit py-2 px-4 cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors"
            >
              Reading mode
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
