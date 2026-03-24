import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router";

export default function HomeHeader({ title }: { title: string }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-100 flex bg-secondary-grey-1 w-full items-center px-8 py-4 border-b border-black/10 max-w-5xl mx-auto shadow-lg">
      <button
        onClick={() => navigate(-1)}
        className="cursor-pointer"
        aria-label="Go back"
      >
        <ChevronLeft />
      </button>
      <h1 className="absolute left-1/2 -translate-x-1/2 font-sans font-semibold text-xl">
        {title}
      </h1>
    </header>
  );
}
