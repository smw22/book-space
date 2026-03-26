import { requireUser } from "~/services/auth.server";
import type { Route } from "./+types/like-review";
import Review from "~/db/models/Review";
import { redirect } from "react-router";

export async function action({ request, params }: Route.ActionArgs) {
  const currentUser = await requireUser(request);
  const { reviewId } = params;

  const review = await Review.findById(reviewId);

  if (!review) {
    throw new Response("Review not found", { status: 404 });
  }

  const currentUserId = currentUser._id.toString();
  const alreadyLiked = review.likes.some(
    (likeUserId) => likeUserId.toString() === currentUserId,
  );

  if (alreadyLiked) {
    review.likes = review.likes.filter(
      (likeUserId) => likeUserId.toString() !== currentUserId,
    );
  } else {
    review.likes.push(currentUser._id);
  }

  await review.save();

  return redirect(`/home/book/${review.book.toString()}`);
}
