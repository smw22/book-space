import { requireUser } from "~/services/auth.server";
import type { Route } from "./+types/delete-review";
import Review from "~/db/models/Review";
import { redirect } from "react-router";

export async function action({ request, params }: Route.ActionArgs) {
  const currentUser = await requireUser(request);
  const { reviewId } = params;

  const review = await Review.findById(reviewId);

  if (!review || review.user.toString() !== currentUser._id.toString()) {
    throw new Response("Unauthorized", { status: 401 });
  }

  const bookId = review.book.toString();
  await Review.deleteOne({ _id: reviewId });

  return redirect(`/home/book/${bookId}`);
}
