import { BarChart3, Home, MessageCircle, User } from "lucide-react";
import { NavLink } from "react-router";

export default function NavigationFooter({
  userId,
}: {
  userId: string | null;
}) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 max-w-5xl m-auto border-t border-black/20 bg-secondary-grey-1">
      <nav className="mx-auto grid w-full max-w-5xl grid-cols-4 px-6 py-2">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `flex min-h-12 items-center justify-center ${
              isActive ? "black" : ""
            }`
          }
          aria-label="Home"
        >
          {({ isActive }) => <Home fill={isActive ? "currentColor" : "none"} />}
        </NavLink>

        <NavLink
          to="/chat"
          className={({ isActive }) =>
            `flex min-h-12 items-center justify-center ${
              isActive ? "black" : ""
            }`
          }
          aria-label="Chat"
        >
          {({ isActive }) => (
            <MessageCircle fill={isActive ? "currentColor" : "none"} />
          )}
        </NavLink>

        <NavLink
          to="/stats"
          className={({ isActive }) =>
            `flex min-h-12 items-center justify-center ${
              isActive ? "black" : ""
            }`
          }
          aria-label="Stats"
        >
          {({ isActive }) => (
            <BarChart3 fill={isActive ? "currentColor" : "none"} />
          )}
        </NavLink>

        <NavLink
          to={`/profile/${userId}`}
          className={({ isActive }) =>
            `flex min-h-12 items-center justify-center ${
              isActive ? "black" : ""
            }`
          }
          aria-label="Profile"
        >
          {({ isActive }) => <User fill={isActive ? "currentColor" : "none"} />}
        </NavLink>
      </nav>
    </footer>
  );
}
