import { Link } from "react-router";
import type { Route } from "./+types/unauthorized";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Unauthorized page" },
    {
      name: "description",
      content: "You are not authorized to access this page.",
    },
  ];
}

export default function Unauthorized() {
  return (
    <section className="flex flex-col h-screen items-center justify-center gap-4">
      <h1 className="font-serif text-2xl">
        You do not have access to that feature
      </h1>

      <div className="flex flex-col gap-2">
        <Link
          to="/register"
          className="w-full bg-primary-brown text-white px-4 py-2 rounded-lg text-center"
        >
          Get Started
        </Link>
        <p>
          Already have an account?{" "}
          <Link to="/login" className="underline text-blue-500">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
