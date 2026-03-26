import { Form, redirect, useNavigate } from "react-router";
import { authenticator } from "../services/auth.server";
import { sessionStorage } from "../services/session.server";

import type { Route } from "./+types/login";
import { Link } from "react-router";
import { ChevronLeft } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login page" },
    { name: "description", content: "Welcome to your login page!" },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  try {
    // We call the method with the name of the strategy
    const user = await authenticator.authenticate("form-pass", request);

    const session = await sessionStorage.getSession(
      request.headers.get("cookie"),
    );

    session.set("user", user);

    return redirect("/home", {
      headers: {
        "Set-Cookie": await sessionStorage.commitSession(session),
      },
    });
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }

    throw error;
  }
}

// Check if the user is already authenticated
export async function loader({ request }: Route.LoaderArgs) {
  const session = await sessionStorage.getSession(
    request.headers.get("cookie"),
  );
  const user = session.get("user");

  if (user) return redirect("/home");

  return null;
}

export default function Login({ actionData }: Route.ComponentProps) {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="login-heading"
      className="flex min-h-[95dvh] flex-col gap-4"
    >
      <button
        onClick={() => navigate(-1)}
        className="cursor-pointer"
        aria-label="Go back"
      >
        <ChevronLeft />
      </button>
      <h1 id="login-heading" className="font-serif text-2xl">
        Welcome back, log in to continue
      </h1>

      {actionData?.error ? (
        <div className="text-red-500 p-1" role="alert">
          {actionData.error}
        </div>
      ) : null}

      <Form method="post" className="flex flex-1 flex-col gap-4">
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm md:text-base">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="john@gmail.com"
            required
            className="border border-black p-3 rounded-lg"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="text-sm md:text-base">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="password"
            autoComplete="current-password"
            required
            className="border border-black p-3 rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="mt-auto w-full font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded-lg text-center cursor-pointer"
        >
          Log In
        </button>
        <p className="text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/register" className="underline text-blue-500">
            Sign up
          </Link>
        </p>
      </Form>
    </section>
  );
}
