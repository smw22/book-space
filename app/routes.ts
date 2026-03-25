import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("/", "routes/appLayout.tsx", [
    index("routes/frontpage.tsx"),

    route("home", "routes/home/home.tsx"),
    route("home/books/popular", "routes/home/popular-books.tsx"),
    route("home/books/short", "routes/home/short-books.tsx"),
    route("home/books/top", "routes/home/top-books.tsx"),
    route("home/books/:genreType", "routes/home/book-genre.tsx"),
    route("home/book/:bookId", "routes/home/book.tsx"),
    route("home/search", "routes/home/search.tsx"),
  ]),
] satisfies RouteConfig;
