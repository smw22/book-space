import bcrypt from "bcryptjs";
import { model, Schema, Types, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    email: {
      type: String,
      lowercase: true,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      match: [/@/, "Please provide a valid email address containing '@'."],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    firstName: {
      type: String,
      required: [true, "First name is required"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
    },
    userName: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
    },
    avatar: {
      type: String,
    },
    savedBooks: [
      {
        type: Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
    ownedBooks: [
      {
        type: Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
  },
  { timestamps: true },
);

// Hash the password before saving
userSchema.pre("save", async function () {
  const user = this;

  if (!user.isModified("password")) {
    return;
  }

  if (!user.password) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(user.password, salt);
});

export type UserType = InferSchemaType<typeof userSchema> & {
  _id: Types.ObjectId;
};

// Export the model
export default model<UserType>("User", userSchema);
