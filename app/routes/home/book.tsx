import { Form, Link, redirect, useFetcher, useNavigate } from "react-router";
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
  Send,
  Sparkles,
  Star,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import { requireUser } from "~/services/auth.server";
import User from "~/db/models/User";
import Review from "~/db/models/Review";
import { formatReviewDate } from "~/utils/formatDates";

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
    const reviews = await Review.find({ book: params.bookId })
      .populate("user", "userName avatar")
      .sort({ createdAt: -1 })
      .lean();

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

    const userData = await User.findById(user._id)
      .select(["savedBooks", "avatar"])
      .lean();
    const isSaved =
      userData?.savedBooks?.some(
        (savedBookId) => savedBookId.toString() === book._id.toString(),
      ) ?? false;

    const reviewsWithUserData = reviews.map((review) => ({
      ...review,
      id: review._id.toString(),
      isLikedByCurrentUser:
        review.likes?.some(
          (likedUserId) => likedUserId.toString() === user._id.toString(),
        ) ?? false,
      user:
        typeof review.user === "object" && review.user
          ? {
              id: "_id" in review.user ? String(review.user._id) : "",
              userName:
                "userName" in review.user
                  ? String(review.user.userName)
                  : "Anonymous",
              avatar:
                "avatar" in review.user ? String(review.user.avatar || "") : "",
            }
          : { id: "", userName: "Anonymous", avatar: "" },
    }));

    return {
      user: {
        id: user._id.toString(),
        userName: user.userName,
      },
      book: {
        ...book,
        id: book._id.toString(),
      },
      isSaved,
      userAvatar: userData?.avatar ?? "",
      authorBooks,
      similarBooks,
      reviewsWithUserData,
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
  const fetcher = useFetcher();
  const {
    user,
    book,
    isSaved,
    userAvatar,
    authorBooks,
    similarBooks,
    reviewsWithUserData,
  } = loaderData;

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
        <fetcher.Form method="post" action="/profile/save-book">
          <input type="hidden" name="bookId" value={book.id} />
          <button
            type="submit"
            className="cursor-pointer"
            aria-label={isSaved ? "Remove from saved" : "Save book"}
          >
            {isSaved ? <Bookmark fill="black" /> : <Bookmark />}
          </button>
        </fetcher.Form>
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

      <section>
        <div className="flex justify-between py-2">
          <h2 className="font-sans font-semibold text-xl">Reviews</h2>
        </div>

        <div className="flex items-center gap-2 pb-2">
          <img
            src={userAvatar || "https://placehold.net/avatar.png"}
            alt="Your avatar"
            className="w-9 h-9 rounded-full object-cover border border-black/30 shrink-0"
          />

          <fetcher.Form
            method="post"
            action={`/profile/add-review/${book.id}`}
            className="flex items-center gap-2 flex-1"
          >
            <input type="hidden" name="bookId" value={book.id} />
            <input
              type="text"
              name="description"
              placeholder="Write a review"
              className="flex-1 h-10 rounded-lg border border-black/50 bg-transparent px-3 text-sm outline-none focus:ring-1 focus:ring-black/40"
            />
            <button
              type="submit"
              aria-label="Submit review"
              className="cursor-pointer"
            >
              <Send size={20} />
            </button>
          </fetcher.Form>
        </div>
        {reviewsWithUserData.map((review) => (
          <article key={review.id} className="border-b border-black/10 py-4">
            <div className="flex items-start gap-3">
              <img
                src={review.user.avatar || "https://placehold.net/avatar.png"}
                alt={review.user.userName || "User avatar"}
                className="w-9 h-9 rounded-full object-cover border border-black/30 shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-base leading-none">
                    {review.user.userName}
                  </p>
                  <p className="text-xs text-black/55 whitespace-nowrap">
                    {formatReviewDate(review.createdAt)}
                  </p>
                </div>

                <p className="mt-2 text-base leading-relaxed text-black/85">
                  {review.description}
                </p>

                <div className="mt-3 flex gap-2 items-center justify-between">
                  <fetcher.Form
                    method="post"
                    action={`/profile/like-review/${review.id}`}
                  >
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 text-sm text-black/75"
                    >
                      <ThumbsUp
                        size={16}
                        fill={review.isLikedByCurrentUser ? "black" : "none"}
                      />
                      ({review.likes?.length || 0})
                    </button>
                  </fetcher.Form>

                  {review.user.id === user.id && (
                    <fetcher.Form
                      method="post"
                      action={`/profile/delete-review/${review.id}`}
                      className="flex items-center"
                    >
                      <button
                        type="submit"
                        aria-label="Delete review"
                        className="inline-flex items-center gap-1.5 text-sm text-black/75"
                      >
                        <Trash2 size={16} />
                      </button>
                    </fetcher.Form>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
