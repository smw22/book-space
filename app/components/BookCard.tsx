import { Bookmark, Star } from "lucide-react";
import { Form, Link, useFetcher } from "react-router";

type Props = {
  id: string;
  title: string;
  author: string;
  rating: number;
  coverImage: { url: string };
  isSaved?: boolean;
};

export default function BookCard({
  id,
  title,
  author,
  rating,
  coverImage,
  isSaved,
}: Props) {
  const fullStars = Math.round(rating);
  const emptyStars = 5 - fullStars;

  const fetcher = useFetcher();

  return (
    <div className="w-full max-w-3xl flex gap-4 p-4">
      <img
        src={coverImage.url}
        alt={`Cover of ${title}`}
        className="w-28 h-full object-cover rounded-lg shrink-0"
      />

      <div className="flex-1 flex flex-col gap-2 relative">
        <fetcher.Form
          method="post"
          action="/profile/save-book"
          className="absolute top-0 right-0"
        >
          <input type="hidden" name="bookId" value={id} />
          <button
            type="submit"
            className="cursor-pointer"
            aria-label={isSaved ? "Remove from saved" : "Save book"}
          >
            {isSaved ? <Bookmark fill="black" /> : <Bookmark />}
          </button>
        </fetcher.Form>
        <h2 className="font-serif font-semibold text-xl line-clamp-2 pr-8">
          {title}
        </h2>
        <p className="text-sm text-gray-800">by {author}</p>

        {/* Rating stars */}
        <div>
          <div className="flex gap-1">
            {Array(fullStars)
              .fill(0)
              .map((_, i) => (
                <span className="text-lg" key={`full-${i}`}>
                  <Star fill="primary-brown" />
                </span>
              ))}
            {Array(emptyStars)
              .fill(0)
              .map((_, i) => (
                <span className="text-lg" key={`empty-${i}`}>
                  <Star />
                </span>
              ))}
          </div>
          <p className="text-sm">{rating.toFixed(1)}</p>
        </div>

        {/* TODO - add functionality to reading mode button */}
        <Link
          to={`/home/book/${id}`}
          className="mt-auto w-fit py-2 px-4 cursor-pointer border-2 border-primary-brown rounded-lg font-semibold text-sm hover:bg-primary-brown hover:text-white transition-colors"
        >
          Book details
        </Link>
      </div>
    </div>
  );
}
