import { useNavigate } from "react-router";
import type { Route } from "./+types/book";
import BookModel from "../db/models/Book";

export async function loader({ params }: Route.LoaderArgs) {
  const book = await BookModel.findById(params.bookId).lean();

  if (!book) {
    throw new Response("Book not found", { status: 404 });
  }

  const isSaved = false;

  return { book, isSaved };
}

export default function Book({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const { book, isSaved } = loaderData;

  return (
    <main className="flex flex-col items-center max-w-5xl mx-auto md:shadow-lg">
      <div>
        <button
          onClick={() => navigate(-1)}
          className="text-2xl px-2 cursor-pointer"
          aria-label="Go back"
        >
          &lsaquo;
        </button>
        <button
          className="absolute top-0 right-0 text-2xl text-primary-brown hover:scale-110 transition-transform"
          aria-label={isSaved ? "Remove from saved" : "Save book"}
        >
          {isSaved ? "♥" : "♡"}
        </button>
      </div>
      <h1>{book.title}</h1>
    </main>
  );
}
