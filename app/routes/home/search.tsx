import { Search as SearchIcon } from "lucide-react";
import { Form, Link } from "react-router";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";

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

export default function Search() {
  return (
    <>
      <Form method="get" role="search" className="w-full">
        <label htmlFor="search" className="sr-only">
          Search books
        </label>

        <div className="flex h-12 w-full items-center gap-2 rounded-2xl border-2 border-primary-brown bg-secondary-grey-1 px-3">
          <input
            id="search"
            name="search"
            type="text"
            placeholder="Search..."
            className="flex-1 min-w-0 bg-transparent text-xl text-black placeholder:text-black/45 outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-primary-brown"
          >
            <SearchIcon size={22} />
          </button>
        </div>
      </Form>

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
                to={`/home/search?genre=${genre.title.toLowerCase()}`}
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
  );
}
