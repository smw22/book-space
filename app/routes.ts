import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/frontpage.tsx"),

  route("home", "routes/home/home.tsx"),
  route("home/popular-books", "routes/home/popular-books.tsx"),
  route("home/short-books", "routes/home/short-books.tsx"),
  route("home/top-books", "routes/home/top-books.tsx"),
  route("home/book/:bookId", "routes/home/book.tsx"),
] satisfies RouteConfig;
