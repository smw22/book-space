import { FormStrategy } from "remix-auth-form";
import { Authenticator } from "remix-auth";
import User from "../db/models/User";

import bcrypt from "bcryptjs";
import { getSession } from "./session.server";

export const authenticator = new Authenticator<{ _id: string }>();

async function verifyUser(
  email: string,
  password: string,
): Promise<{ _id: string }> {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new Error("No user found with this email.");
  }

  if (!user.password) {
    throw new Error(
      "This account was created using a social login provider. Please sign in with a provider instead.",
    );
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw new Error("Invalid password.");
  }

  return { _id: user._id.toString() };
}

authenticator.use(
  new FormStrategy(async ({ form }) => {
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    return await verifyUser(email, password);
  }),

  "form-pass",
);

// Helper functions

export async function getUser(request: Request) {
  const session = await getSession(request.headers.get("cookie"));
  const userId = session.get("user")?._id;
  if (!userId) return null;
  return userId;
}

export async function requireUser(request: Request) {
  const session = await getSession(request.headers.get("cookie"));
  const user = session.get("user");

  if (!user) {
    throw new Response("You must be signed in to view this page.", {
      status: 401,
      statusText: "Unauthorized",
    });
  }

  return user;
}

export async function requireOwner(
  request: Request,
  params: { userId: string },
) {
  const session = await getSession(request.headers.get("cookie"));
  const sessionUser = session.get("user");

  if (!sessionUser?._id) {
    throw new Response("You must be signed in to view this page.", {
      status: 401,
      statusText: "Unauthorized",
    });
  }

  const currentUserId = sessionUser._id;
  const user = await User.findById(params.userId);

  if (!user) {
    throw new Response("User not found.", { status: 404 });
  }

  if (user._id.toString() !== currentUserId) {
    throw new Response("You do not have permission to view this page.", {
      status: 403,
      statusText: "Forbidden",
    });
  }

  return currentUserId;
}
