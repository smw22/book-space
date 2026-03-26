import { Outlet, useLocation } from "react-router";
import FrontpageFooter from "../components/FrontpageFooter";
import NavigationFooter from "../components/NavigationFooter";

export default function AppLayout() {
  const location = useLocation();

  return (
    <>
      <main
        className={`mx-auto max-w-5xl p-4 md:shadow-lg ${location.pathname === "/" ? "pb-0" : "pb-16"}`}
      >
        <Outlet />
      </main>
      {location.pathname === "/" ||
      location.pathname === "/login" ||
      location.pathname === "/register" ? (
        <FrontpageFooter />
      ) : (
        <NavigationFooter />
      )}
    </>
  );
}
