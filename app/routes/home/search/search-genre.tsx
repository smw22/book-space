import { Link } from "react-router";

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

export default function SearchGenre() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {genres.map((genre) => (
        <Link to={`/home/books/${genre.title.toLowerCase()}`} key={genre.title}>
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
  );
}
