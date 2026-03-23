import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/frontpage.tsx"),
  route("home", "routes/home.tsx"),
  route("test", "routes/test.tsx"),
  route("popular-books", "routes/popular-books.tsx"),
] satisfies RouteConfig;
