import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/frontpage.tsx"),
  route("home", "routes/home.tsx"),
  route("popular-books", "routes/popular-books.tsx"),
  route("short-books", "routes/short-books.tsx"),
  route("top-books", "routes/top-books.tsx"),

  route("home/book/:bookId", "routes/book.tsx"),
] satisfies RouteConfig;
