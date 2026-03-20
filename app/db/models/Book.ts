import mongoose from "mongoose";

const { Schema } = mongoose;

const coverImageSchema = new Schema(
  {
    url: { type: String, required: true },
    width: { type: Number },
    height: { type: Number },
  },
  // NOTE - In the database structure, the coverImage object is just an embedded value object. That is why I set _id to false
  { _id: false },
);

const bookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: [String],
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    releaseYear: {
      type: Number,
      min: 0,
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    pageCount: {
      type: Number,
      min: 1,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    ratingsCount: {
      type: Number,
      min: 0,
      default: 0,
    },
    tags: {
      type: [String],
      default: [],
    },
    moods: {
      type: [String],
      default: [],
    },
    genres: {
      type: [String],
      default: [],
    },
    coverImage: {
      type: coverImageSchema,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for searching and filtering patterns in the design
// NOTE - The design filters things that are not in the mockup database. Either add data to each book or ignore design and filter by other fields maybe
bookSchema.index({ title: 1 });
bookSchema.index({ genres: 1 });
bookSchema.index({ moods: 1 });
bookSchema.index({ tags: 1 });

// Extra indexes if I  also want to support sorting by rating and release year
bookSchema.index({ rating: -1 }); // sort by top rated
bookSchema.index({ releaseYear: -1 }); // sort by newest

const Book = mongoose.model("Book", bookSchema);

export default Book;
