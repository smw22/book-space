import { Outlet, useLocation } from "react-router";
import FrontpageFooter from "../components/FrontpageFooter";
import NavigationFooter from "../components/NavigationFooter";
import type { Route } from "./+types/appLayout";
import { getUser } from "~/services/auth.server";
import User from "~/db/models/User";

export async function loader({ request }: Route.LoaderArgs) {
  try {
    const userId = await getUser(request);

    const savedBooksDoc = userId
      ? await User.findById(userId).select("savedBooks").lean()
      : null;

    const savedBooksIds =
      savedBooksDoc?.savedBooks?.map((id) => id.toString()) ?? [];

    return { userId, savedBooksIds };
  } catch (error) {
    throw error;
  }
}

export default function AppLayout({ loaderData }: Route.ComponentProps) {
  const { userId, savedBooksIds } = loaderData;
  const location = useLocation();

  return (
    <>
      <main
        className={`mx-auto max-w-5xl p-4 md:shadow-lg ${location.pathname === "/" ? "pb-0" : "pb-16"}`}
      >
        <Outlet context={{ userId, savedBooksIds }} />
      </main>
      {location.pathname === "/" ||
      location.pathname === "/login" ||
      location.pathname === "/register" ? (
        <FrontpageFooter />
      ) : (
        <NavigationFooter userId={userId} />
      )}
    </>
  );
}
