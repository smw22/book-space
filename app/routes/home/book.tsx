import { Form, Link, redirect, useNavigate } from "react-router";
import type { Route } from "./+types/book";
import BookModel from "../../db/models/Book";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import BookSwiper from "~/components/BookSwiper";
import {
  Bookmark,
  BookOpenText,
  ChevronLeft,
  Sparkles,
  Star,
} from "lucide-react";
import { requireUser } from "~/services/auth.server";
import User from "~/db/models/User";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Book page" },
    { name: "description", content: "Welcome to the book page!" },
  ];
}

export async function loader({ params, request }: Route.LoaderArgs) {
  try {
    const user = await requireUser(request);
    const book = await BookModel.findById(params.bookId).lean();

    if (!book) {
      throw new Response("Book not found", { status: 404 });
    }

    const authorBooksRaw = await BookModel.find({
      author: book.author,
    })
      .limit(10)
      .lean();

    const authorBooks = authorBooksRaw.map((book) => ({
      ...book,
      id: book._id.toString(),
    }));

    // TODO - Make this logic a bit more specific, find 2 or more genres that match
    const similarBooksRaw = await BookModel.find({
      genres: { $in: book.genres },
      _id: { $ne: book._id },
    })
      .limit(10)
      .lean();

    const similarBooks = similarBooksRaw.map((book) => ({
      ...book,
      id: book._id.toString(),
    }));

    // TODO: Implement saved books functionality and replace this with actual check

    const userData = await User.findById(user._id).select("savedBooks").lean();
    const isSaved =
      userData?.savedBooks?.some(
        (savedBookId) => savedBookId.toString() === book._id.toString(),
      ) ?? false;

    return {
      book: {
        ...book,
        id: book._id.toString(),
      },
      isSaved,
      authorBooks,
      similarBooks,
    };
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function Book({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();
  const { book, isSaved, authorBooks, similarBooks } = loaderData;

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
        <Form method="post" action="/profile/save-book">
          <input type="hidden" name="bookId" value={book.id} />
          <button
            type="submit"
            className="cursor-pointer"
            aria-label={isSaved ? "Remove from saved" : "Save book"}
          >
            {isSaved ? <Bookmark fill="black" /> : <Bookmark />}
          </button>
        </Form>
      </div>

      <section className="flex flex-col items-center border-b border-black/80 pb-4">
        <img
          src={book.coverImage?.url || "https://placehold.net/400x600.png"}
          alt={`Cover of ${book.title}`}
          className="w-44 h-64 object-cover rounded-md shadow-sm"
        />

        <h1 className="mt-4 text-4xl font-serif leading-tight text-center">
          {book.title}
        </h1>

        <p className="mt-1 text-sm text-black/70">
          by{" "}
          {Array.isArray(book.author)
            ? book.author.join(", ")
            : book.author || "Unknown"}
        </p>

        <div className="flex justify-center mt-4 gap-2 w-full">
          <Link
            to={`/reading-mode/${book.id}`}
            className="mt-auto w-full md:w-fit text-center py-2 px-4 cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors"
          >
            Reading mode
          </Link>
          <Link
            to={`/chat/${book.id}`}
            className="mt-auto w-full md:w-fit text-center py-2 px-4 cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors"
          >
            Join the chat
          </Link>
        </div>
      </section>

      <section className="py-3">
        <div className="flex items-center justify-evenly md:justify-center md:gap-8">
          <span className="flex gap-1">
            <Star /> {book.rating.toFixed(1)}
          </span>
          <span className="text-black/30">|</span>
          <span className="flex gap-1">
            <Sparkles />
            {book.genres?.[0]}
          </span>
          <span className="text-black/30">|</span>
          <span className="flex gap-1">
            <BookOpenText />
            {book.ratingsCount}
          </span>
        </div>
      </section>

      <section className="pt-3 mb-4">
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="items-start gap-3 py-0 group underline">
              <div className="min-w-0 flex-1 text-left">
                <p className="text-sm font-semibold">Description</p>
                <p className="mt-1 line-clamp-2 text-sm font-normal text-black/80 group-aria-expanded:hidden">
                  {book.description || "No description available."}
                </p>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-2 text-sm text-black/80 h-fit">
              {book.description || "No description available."}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section>
        <div className="flex justify-between py-2">
          <h2 className="font-sans font-semibold text-xl">
            Other books by this author
          </h2>
        </div>
        <BookSwiper books={authorBooks} />
      </section>

      <section>
        <div className="flex justify-between py-2">
          <h2 className="font-sans font-semibold text-xl">
            Similar books you might like
          </h2>
        </div>
        <BookSwiper books={similarBooks} />
      </section>

      {/* TODO - Add reviews section when I add reviews to the database */}
    </>
  );
}
