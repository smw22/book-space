import { Search as SearchIcon } from "lucide-react";
import { Form, Link, useNavigation, useSubmit } from "react-router";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import Book from "../../db/models/Book";
import type { Route } from "./+types/search";
import { useEffect, useState } from "react";
import BookCard from "~/components/BookCard";

const genres = [
  {
    title: "Romance",
    imageUrl: "/genres/romance.jpg",
  },
  {
    title: "Thriller",
    imageUrl: "/genres/thriller.jpg",
  },
  {
    title: "Fiction",
    imageUrl: "/genres/fiction.jpg",
  },
  {
    title: "Fantasy",
    imageUrl: "/genres/fantasy.jpg",
  },
  {
    title: "Drama",
    imageUrl: "/genres/drama.jpg",
  },
  {
    title: "Classics",
    imageUrl: "/genres/classics.jpg",
  },
];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Search Books page" },
    { name: "description", content: "Welcome to the search books page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.trim() || "";

  const filter = q
    ? {
        $or: [
          { title: { $regex: q, $options: "i" } },
          { author: { $regex: q, $options: "i" } },
        ],
      }
    : {};

  const booksRaw = await Book.find({
    ...filter,
  })
    .limit(15)
    .lean();

  const books = booksRaw.map((book) => ({
    ...book,
    id: book._id.toString(),
  }));

  return { q, books };
}

export default function Search({ loaderData }: Route.ComponentProps) {
  const { q, books } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";

  const [query, setQuery] = useState(q || "");

  const hasQuery = query.trim().length > 1;

  useEffect(() => {
    setQuery(q || "");
  }, [q]);

  return (
    <>
      <Form
        role="search"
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

      {!hasQuery && (
        <>
          <Tabs defaultValue="genres" className="mt-4 w-full">
            <TabsList className="w-full rounded-xl bg-primary-brown">
              <TabsTrigger
                value="genres"
                className="rounded-lg text-xl text-secondary-grey-1 data-active:bg-secondary-grey-1 data-active:text-primary-brown"
              >
                Genres
              </TabsTrigger>
              <TabsTrigger
                value="filters"
                className="rounded-lg text-xl text-secondary-grey-1 data-active:bg-secondary-grey-1 data-active:text-primary-brown"
              >
                Filters
              </TabsTrigger>
            </TabsList>

            <TabsContent value="genres" className="mt-5">
              <div className="grid grid-cols-2 gap-4">
                {genres.map((genre) => (
                  <Link
                    to={`/home/books/${genre.title.toLowerCase()}`}
                    key={genre.title}
                  >
                    <button
                      key={genre.title}
                      type="button"
                      className="relative aspect-7/5 overflow-hidden rounded-xl border border-black/20 bg-secondary-grey-3 text-left"
                    >
                      <img
                        src={genre.imageUrl}
                        alt={genre.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute left-3 bottom-2 font-serif text-2xl md:text-4xl font-semibold text-white">
                        {genre.title}
                      </span>
                    </button>
                  </Link>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="filters" className="mt-5">
              <div className="rounded-xl border border-black/20 bg-secondary-grey-2 p-4 text-black/70">
                Filter controls go here
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}

      {hasQuery && (
        <div className="my-6">
          {isLoading && <p className="text-center">Loading...</p>}
          {!isLoading && books.length === 0 && (
            <p className="text-center">No books found for "{q}"</p>
          )}
          {!isLoading && books.length > 0 && (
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
                            url: "https://www.viboitaly.com/images/placeholder-a_1727794775.jpg",
                          }
                    }
                    isSaved={false}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
}
