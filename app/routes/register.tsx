import { Form, Link, redirect, useNavigate } from "react-router";
import type { Route } from "./+types/register";

import User from "../db/models/User";
import { getSession } from "../services/session.server";
import { ChevronLeft } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Register page" },
    { name: "description", content: "Welcome to your register page!" },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  try {
    const formData = await request.formData();
    const email = String(formData.get("email") ?? "")
      .trim()
      .toLowerCase();
    const password = String(formData.get("password") ?? "");
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const userName = String(formData.get("userName") ?? "").trim();

    if (!email || !password || !firstName || !lastName || !userName) {
      return { error: "Please fill in all required fields." };
    }

    const existingUser = await User.findOne({ email }).lean();
    if (existingUser) {
      return { error: "An account with this email already exists." };
    }

    const existingUserName = await User.findOne({ userName }).lean();
    if (existingUserName) {
      return { error: "An account with this username already exists." };
    }

    await User.create({
      email,
      password,
      firstName,
      lastName,
      userName,
    });

    return redirect("/login");
  } catch (error) {
    if (error instanceof Error) {
      return { error: error.message };
    }

    throw error;
  }
}

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get("cookie"));
  const user = session.get("user");

  if (user) return redirect("/home");

  return null;
}

export default function Register({ actionData }: Route.ComponentProps) {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="signup-heading"
      className="flex min-h-[95dvh] flex-col gap-4"
    >
      <button
        onClick={() => navigate(-1)}
        className="cursor-pointer"
        aria-label="Go back"
      >
        <ChevronLeft />
      </button>
      <h1 id="signup-heading" className="font-serif text-2xl">
        Welcome, Sign up to continue
      </h1>

      <Form method="post" className="flex flex-1 flex-col gap-4">
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm md:text-base">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="border border-black p-3 rounded-lg"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="text-sm md:text-base">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="border border-black p-3 rounded-lg"
          />
        </div>

        <div className="flex w-full flex-row flex-wrap gap-2">
          <div className="flex min-w-0 flex-1 flex-col">
            <label htmlFor="firstName" className="text-sm md:text-base">
              First name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              className="border border-black p-3 rounded-lg"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <label htmlFor="lastName" className="text-sm md:text-base">
              Last name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              className="border border-black p-3 rounded-lg"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="userName" className="text-sm md:text-base">
            User name
          </label>
          <input
            id="userName"
            name="userName"
            type="text"
            required
            className="border border-black p-3 rounded-lg"
          />
        </div>

        {actionData?.error ? (
          <div className="text-red-500 p-1" role="alert">
            {actionData.error}
          </div>
        ) : null}

        <button
          type="submit"
          className="mt-auto w-full font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded-lg text-center cursor-pointer"
        >
          Sign Up
        </button>
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="underline text-blue-500">
            Log in
          </Link>
        </p>
      </Form>
    </section>
  );
}
