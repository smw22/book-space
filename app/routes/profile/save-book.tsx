import type { Route } from "./+types/save-book";
import { redirect } from "react-router";
import { requireUser } from "~/services/auth.server";
import User from "~/db/models/User";

export async function action({ request }: Route.ActionArgs) {
  const currentUser = await requireUser(request);
  const formData = await request.formData();
  const bookId = String(formData.get("bookId") ?? "").trim();

  if (!bookId) {
    return new Response("Book ID is required", { status: 400 });
  }

  const user = await User.findById(currentUser._id).select("savedBooks").lean();

  const isAlreadySaved =
    user?.savedBooks?.some((id) => id.toString() === bookId) ?? false;

  await User.findByIdAndUpdate(currentUser._id, {
    [isAlreadySaved ? "$pull" : "$addToSet"]: { savedBooks: bookId },
  });

  return redirect(request.headers.get("referer") || "/home");
}
