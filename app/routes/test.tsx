import Book from "../db/models/Book";
import type { Route } from "./+types/test";

export async function loader() {
  const books = await Book.find({}).limit(3).lean();
  console.log("Books in test loader:", books);
  return { books };
}

export default function Test({ loaderData }: Route.ComponentProps) {
  const { books } = loaderData;

  return (
    <div>
      <h1>test route</h1>
      <div>
        {books.map((book) => (
          <div key={book.slug}>
            <h2>{book.title}</h2>
            <img src={book.coverImage?.url} alt="" width={200} />
          </div>
        ))}
      </div>
    </div>
  );
}
