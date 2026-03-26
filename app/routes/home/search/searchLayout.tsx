import { Search as SearchIcon } from "lucide-react";
import {
  Form,
  NavLink,
  Outlet,
  redirect,
  useNavigation,
  useOutletContext,
  useSearchParams,
  useSubmit,
} from "react-router";
import Book from "../../../db/models/Book";
import type { Route } from "./+types/searchLayout";
import { useEffect, useState } from "react";
import BookCard from "~/components/BookCard";
import { requireUser } from "~/services/auth.server";
import type { AppLayoutContext } from "~/types/save-context";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Search Books page" },
    { name: "description", content: "Welcome to the search books page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  try {
    await requireUser(request);

    const url = new URL(request.url);
    const q = url.searchParams.get("q")?.trim() || "";
    const moods = url.searchParams.getAll("moods");
    const releaseBefore = url.searchParams.get("releaseBefore")?.trim();
    const releaseAfter = url.searchParams.get("releaseAfter")?.trim();
    const releaseExact = url.searchParams.get("releaseExact")?.trim();
    const pagesMin = url.searchParams.get("pagesMin")?.trim();
    const pagesMax = url.searchParams.get("pagesMax")?.trim();

    const searchFilter = q
      ? {
          $or: [
            { title: { $regex: q, $options: "i" } },
            { author: { $regex: q, $options: "i" } },
          ],
        }
      : {};

    // TODO - Add checks to ensure that the release year and page count filters are valid numbers before using them in the query.
    const moodFilter = moods.length > 0 ? { moods: { $in: moods } } : {};
    const releaseBeforeFilter = releaseBefore
      ? { releaseYear: { $lte: parseInt(releaseBefore) } }
      : {};
    const releaseAfterFilter = releaseAfter
      ? { releaseYear: { $gte: parseInt(releaseAfter) } }
      : {};
    const releaseExactFilter = releaseExact
      ? { releaseYear: parseInt(releaseExact) }
      : {};
    const pagesMinFilter = pagesMin
      ? { pageCount: { $gte: parseInt(pagesMin) } }
      : {};
    const pagesMaxFilter = pagesMax
      ? { pageCount: { $lte: parseInt(pagesMax) } }
      : {};

    const booksRaw = await Book.find({
      ...searchFilter,
      ...moodFilter,
      ...releaseBeforeFilter,
      ...releaseAfterFilter,
      ...releaseExactFilter,
      ...pagesMinFilter,
      ...pagesMaxFilter,
    })
      .limit(15)
      .lean();

    const books = booksRaw.map((book) => ({
      ...book,
      id: book._id.toString(),
    }));

    return {
      q,
      moods,
      releaseBefore,
      releaseAfter,
      releaseExact,
      pagesMin,
      pagesMax,
      books,
    };
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function Search({ loaderData }: Route.ComponentProps) {
  const { q, books } = loaderData;
  const { savedBooksIds } = useOutletContext<AppLayoutContext>();
  const savedSet = new Set(savedBooksIds);

  const submit = useSubmit();
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";

  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(q || "");

  const hasFilterQuery =
    searchParams.getAll("moods").length > 0 ||
    [
      "releaseBefore",
      "releaseAfter",
      "releaseExact",
      "pagesMin",
      "pagesMax",
    ].some((key) => (searchParams.get(key) ?? "").trim() !== "");

  const hasActiveSearch = query.trim().length > 1 || hasFilterQuery;

  useEffect(() => {
    setQuery(q || "");
  }, [q]);

  return (
    <>
      <Form
        role="search"
        method="get"
        onChange={(e) => {
          const isFirstSearch = q === null;
          submit(e.currentTarget, {
            replace: !isFirstSearch,
          });
        }}
        className="w-full"
      >
        <label htmlFor="q" className="sr-only">
          Search books
        </label>

        <div className="flex h-12 w-full items-center gap-2 rounded-2xl border-2 border-primary-brown bg-secondary-grey-1 px-3">
          <input
            aria-label="Search books"
            id="q"
            name="q"
            type="search"
            onChange={(e) => setQuery(e.currentTarget.value)}
            placeholder="Search..."
            value={query}
            className="flex-1 min-w-0 bg-transparent text-xl placeholder:text-black/45 outline-none"
          />

          <button
            aria-label="Search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-primary-brown"
          >
            <SearchIcon size={22} />
          </button>
        </div>
      </Form>

      {!hasActiveSearch && (
        <div>
          <div className="my-4 grid w-full grid-cols-2 rounded-xl border-2 border-primary-brown bg-secondary-grey-1 p-0.5">
            <NavLink
              to="."
              end
              className={({ isActive }) =>
                `rounded-lg px-4 py-1 text-center text-xl transition-colors ${
                  isActive
                    ? "bg-primary-brown text-secondary-grey-1"
                    : "text-primary-brown hover:bg-primary-brown/10"
                }`
              }
            >
              Genres
            </NavLink>
            <NavLink
              to="filters"
              className={({ isActive }) =>
                `rounded-lg px-4 py-1 text-center text-xl transition-colors ${
                  isActive
                    ? "bg-primary-brown text-secondary-grey-1"
                    : "text-primary-brown hover:bg-primary-brown/10"
                }`
              }
            >
              Filters
            </NavLink>
          </div>

          <Outlet />
        </div>
      )}

      {hasActiveSearch && (
        <div className="my-6">
          {isLoading && <p className="text-center">Loading...</p>}
          {!isLoading && books.length === 0 && (
            <p className="text-center">
              {q
                ? `No books found for "${q}"`
                : "No books found with the selected filters."}
            </p>
          )}
          {!isLoading && books.length > 0 && (
            <>
              <h1 className="font-sans font-semibold text-xl">Results:</h1>
              <ul>
                {books.map((book) => (
                  <li key={book.id}>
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
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </>
  );
}
