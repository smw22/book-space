import { useNavigate } from "react-router";

export default function PopularBooks() {
  const navigate = useNavigate();

  return (
    <main className="flex flex-col items-center max-w-5xl mx-auto md:shadow-lg">
      <div className="relative flex w-full items-center px-8 py-4 border-b border-black/10">
        <button
          onClick={() => navigate(-1)}
          className="text-2xl px-2"
          aria-label="Go back"
        >
          &lsaquo;
        </button>
        <h1 className="absolute left-1/2 -translate-x-1/2 font-sans font-semibold text-xl">
          Popular
        </h1>
      </div>
      {/* TODO - Implement popular books listing */}
    </main>
  );
}
