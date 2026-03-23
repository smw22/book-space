import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/frontpage.tsx"),
  route("home", "routes/home.tsx"),
  route("test", "routes/test.tsx"),
  route("popular-books", "routes/popular-books.tsx"),
  route("short-books", "routes/short-books.tsx"),
  route("top-books", "routes/top-books.tsx"),
] satisfies RouteConfig;
