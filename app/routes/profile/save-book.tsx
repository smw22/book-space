import User from "~/db/models/User";
import type { Route } from "./+types/save-book";
import { requireUser } from "~/services/auth.server";
import { redirect } from "react-router";

export async function action({ request, params }: Route.ActionArgs) {
  const currentUser = await requireUser(request);
  const formData = await request.formData();
  const bookId = String(formData.get("bookId") ?? "").trim();

  if (!bookId) {
    return new Response("Book ID is required", { status: 400 });
  }

  await User.findByIdAndUpdate(currentUser._id, {
    $addToSet: { savedBooks: bookId },
  });

  return redirect(request.headers.get("referer") || "/home");
}
