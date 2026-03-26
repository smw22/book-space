import User from "~/db/models/User";
import type { Route } from "./+types/profile";
import {
  Bookmark,
  BookOpen,
  ChevronRight,
  MessageSquareQuote,
  Pencil,
  Star,
} from "lucide-react";
import { Link, redirect } from "react-router";
import { requireOwner } from "~/services/auth.server";
import { Form } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Profile page" },
    { name: "description", content: "Welcome to your profile page!" },
  ];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  try {
    await requireOwner(request, params);

    const user = await User.findById(params.userId).lean();
    const userId = params.userId;

    if (!user) {
      throw new Response("User not found", { status: 404 });
    }

    return {
      user: {
        ...user,
        id: user._id.toString(),
      },
      userId,
    };
  } catch (error) {
    if (
      error instanceof Response &&
      (error.status === 401 || error.status === 403)
    ) {
      throw redirect("/unauthorized");
    }
    throw error;
  }
}

export default function Profile({ loaderData }: Route.ComponentProps) {
  const { user, userId } = loaderData;

  return (
    <section className="mx-auto flex min-h-[95dvh] h-screen w-full flex-col px-4 pb-24 pt-2">
      <div className="relative flex items-center justify-center py-2">
        <h1 className="text-lg font-semibold">Profile</h1>
        <Link
          to={`/profile/edit/${userId}`}
          className="absolute right-0 inline-flex h-9 w-9 items-center justify-center rounded-full"
          aria-label="Settings"
        >
          <Pencil size={20} />
        </Link>
      </div>

      <div className="mt-3 flex flex-col items-center">
        <img
          src={user.avatar || "https://placehold.net/avatar.png"}
          alt="Profile avatar"
          className="h-30 w-30 rounded-full border border-black/80 bg-white object-cover"
        />
        <h2 className="mt-3 text-2xl font-semibold">
          {user.firstName} {user.lastName}
        </h2>
        <p className="text-sm text-black/70">@{user.userName}</p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        {/* TODO - fetch real review count when review model is done */}
        <div>
          <p className="text-xl font-semibold">4</p>
          <p className="text-sm text-black/70">Reviews</p>
        </div>
        <div>
          <p className="text-xl font-semibold">
            {user.savedBooks.length || "0"}
          </p>
          <p className="text-sm text-black/70">Saved Books</p>
        </div>
        <div>
          <p className="text-xl font-semibold">
            {user.ownedBooks.length || "0"}
          </p>
          <p className="text-sm text-black/70">Owned Books</p>
        </div>
      </div>

      <div className="mt-8 divide-y divide-black/10 rounded-lg border border-black/10 bg-white">
        <Link
          to={`/profile/saved-books/${userId}`}
          className="flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-black/5"
        >
          <Bookmark size={16} />
          <span className="flex-1 text-sm">Saved books</span>
          <ChevronRight size={16} className="text-black/60" />
        </Link>

        {/* <button
          type="button"
          className="flex w-full items-center gap-3 px-4 py-4 text-left"
        >
          <MessageSquareQuote size={16} />
          <span className="flex-1 text-sm">My notes and quotes</span>
          <ChevronRight size={16} className="text-black/60" />
        </button> */}

        <Link
          to={`/profile/owned-books/${userId}`}
          type="button"
          className="flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-black/5"
        >
          <BookOpen size={16} />
          <span className="flex-1 text-sm">My books</span>
          <ChevronRight size={16} className="text-black/60" />
        </Link>

        <Link
          to={`/profile/my-reviews/${userId}`}
          className="flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-black/5"
        >
          <Star size={16} />
          <span className="flex-1 text-sm">My reviews</span>
          <ChevronRight size={16} className="text-black/60" />
        </Link>
      </div>

      <Form method="post" action="/logout" className="mx-auto">
        <button
          type="submit"
          className="mt-10 w-32 rounded-lg bg-primary-brown px-4 py-2 text-sm font-medium text-white cursor-pointer"
        >
          Log Out
        </button>
      </Form>
    </section>
  );
}
