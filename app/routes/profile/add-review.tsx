import { requireUser } from "~/services/auth.server";
import type { Route } from "./+types/add-review";
import Review from "~/db/models/Review";
import { redirect } from "react-router";

export async function action({ request, params }: Route.ActionArgs) {
  const currentUser = await requireUser(request);
  const formData = await request.formData();
  const description = formData.get("description");
  const bookId = String(params.bookId ?? formData.get("bookId") ?? "").trim();

  if (!description || !bookId) {
    return new Response("Description and Book ID are required", {
      status: 400,
    });
  }

  const review = await Review.create({
    user: currentUser._id,
    book: bookId,
    description: String(description),
  });

  return redirect(`/home/book/${bookId}`);
}
