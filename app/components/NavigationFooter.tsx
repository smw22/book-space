import { BarChart3, Home, MessageCircle, User } from "lucide-react";

export default function NavigationFooter() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 max-w-5xl m-auto border-t border-black/20 bg-secondary-grey-1">
      <nav className="mx-auto grid w-full max-w-5xl grid-cols-4 px-6 py-2">
        <button
          type="button"
          className="flex min-h-12 items-center justify-center"
          aria-label="Home"
        >
          <Home />
        </button>

        <button
          type="button"
          className="flex min-h-12 items-center justify-center"
          aria-label="Chat"
        >
          <MessageCircle />
        </button>

        <button
          type="button"
          className="flex min-h-12 items-center justify-center"
          aria-label="Stats"
        >
          <BarChart3 />
        </button>

        <button
          type="button"
          className="flex min-h-12 items-center justify-center"
          aria-label="Profile"
        >
          <User />
        </button>
      </nav>
    </footer>
  );
}
