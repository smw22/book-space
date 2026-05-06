import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("/", "routes/appLayout.tsx", [
    index("routes/frontpage.tsx"),
    route("login", "routes/login.tsx"),
    route("logout", "routes/logout.tsx"),
    route("register", "routes/register.tsx"),
    route("unauthorized", "routes/unauthorized.tsx"),

    route("home", "routes/home/home.tsx"),
    route("home/books/popular", "routes/home/popular-books.tsx"),
    route("home/books/short", "routes/home/short-books.tsx"),
    route("home/books/top", "routes/home/top-books.tsx"),
    route("home/books/:genreType", "routes/home/book-genre.tsx"),
    route("home/reading-mode", "routes/home/reading-mode.tsx"),

    route("home/book/:bookId", "routes/home/book/book-details.tsx"),
    route(
      "home/book/:bookId/reading-mode",
      "routes/home/book/book-reading-mode.tsx",
    ),

    route("home/search", "routes/home/search/searchLayout.tsx", [
      index("routes/home/search/search-genre.tsx"),
      route("filters", "routes/home/search/search-filter.tsx"),
    ]),

    route("profile/:userId", "routes/profile/profile.tsx"),
    route("profile/owned-books/:userId", "routes/profile/owned-books.tsx"),
    route("profile/saved-books/:userId", "routes/profile/saved-books.tsx"),
    route("profile/save-book", "routes/profile/save-book.tsx"),
    route("profile/add-book", "routes/profile/add-book.tsx"),
    route("profile/add-review/:bookId", "routes/profile/add-review.tsx"),
    route(
      "profile/delete-review/:reviewId",
      "routes/profile/delete-review.tsx",
    ),
    route("profile/like-review/:reviewId", "routes/profile/like-review.tsx"),

    route("chat", "routes/chat/chat.tsx"),

    route("stats", "routes/stats/stats.tsx"),
  ]),
] satisfies RouteConfig;
