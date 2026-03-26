import { ChevronLeft } from "lucide-react";
import { Link, redirect, useNavigate } from "react-router";
import type { Route } from "./+types/stats";
import { requireUser } from "~/services/auth.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Stats page" },
    { name: "description", content: "Welcome to your stats page!" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  try {
    await requireUser(request);
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function Stats() {
  const navigate = useNavigate();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <button
        onClick={() => navigate(-1)}
        aria-label="Go back"
        className="absolute left-6 top-6 cursor-pointer"
      >
        <ChevronLeft />
      </button>
      <h1 className="font-serif text-3xl">This page is under construction</h1>
      <p className="max-w-md text-sm text-black/75">
        We are working to add this feature soon.
      </p>

      <Link
        to="/home"
        className="rounded-lg bg-primary-brown px-5 py-2 text-white"
      >
        Back to home
      </Link>
    </section>
  );
}
