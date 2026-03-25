import { Search as SearchIcon } from "lucide-react";
import { Form, Link, useNavigation, useSubmit } from "react-router";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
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

const moods = [
  "Emotional",
  "Dark",
  "Funny",
  "Sad",
  "Relaxing",
  "Tense",
  "Mysterious",
  "Reflective",
  "Hopeful",
  "Adventurous",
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
              <Accordion type="single" defaultValue="item-1" className="gap-2">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="font-semibold text-lg">
                    Books by Mood
                  </AccordionTrigger>
                  <AccordionContent>
                    <Form>
                      <div className="grid grid-cols-2 gap-2">
                        {moods.map((mood) => (
                          <div>
                            <input
                              key={mood}
                              id={mood}
                              type="checkbox"
                              name="q"
                              value={mood}
                            />
                            <label htmlFor={mood} className="ml-2 text-sm">
                              {mood}
                            </label>
                          </div>
                        ))}
                      </div>

                      <div className="w-full m-auto justify-center flex gap-2 p-4">
                        <button
                          type="submit"
                          className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
                        >
                          Apply Filters
                        </button>
                        <button
                          type="button"
                          className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center"
                        >
                          Clear Filters
                        </button>
                      </div>
                    </Form>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                  <AccordionTrigger className="font-semibold text-lg">
                    Books by Release year
                  </AccordionTrigger>
                  <AccordionContent>
                    <Form className="space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="releaseBefore"
                            className="mb-1 block text-sm font-medium text-black/70"
                          >
                            Before:
                          </label>
                          <input
                            type="number"
                            name="releaseBefore"
                            id="releaseBefore"
                            placeholder="2008"
                            className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="releaseAfter"
                            className="mb-1 block text-sm font-medium text-black/70"
                          >
                            After:
                          </label>
                          <input
                            type="number"
                            name="releaseAfter"
                            id="releaseAfter"
                            placeholder="2008"
                            className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="releaseExact"
                            className="mb-1 block text-sm font-medium text-black/70"
                          >
                            Exact year:
                          </label>
                          <input
                            type="number"
                            name="releaseExact"
                            id="releaseExact"
                            placeholder="2008"
                            className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                          />
                        </div>
                      </div>

                      <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
                        <button
                          type="submit"
                          className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
                        >
                          Apply Filters
                        </button>
                        <button
                          type="button"
                          className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center"
                        >
                          Clear Filters
                        </button>
                      </div>
                    </Form>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3">
                  <AccordionTrigger className="font-semibold text-lg">
                    Books by Number of Pages
                  </AccordionTrigger>
                  <AccordionContent>
                    <Form className="space-y-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="pagesMin"
                            className="mb-1 block text-sm font-medium text-black/70"
                          >
                            More than:
                          </label>
                          <input
                            type="number"
                            name="pagesMin"
                            id="pagesMin"
                            placeholder="100"
                            className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="pagesMax"
                            className="mb-1 block text-sm font-medium text-black/70"
                          >
                            Less than:
                          </label>
                          <input
                            type="number"
                            name="pagesMax"
                            id="pagesMax"
                            placeholder="100"
                            className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                          />
                        </div>
                      </div>
                      <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
                        <button
                          type="submit"
                          className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
                        >
                          Apply Filters
                        </button>
                        <button
                          type="button"
                          className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center"
                        >
                          Clear Filters
                        </button>
                      </div>
                    </Form>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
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
