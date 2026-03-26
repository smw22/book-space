export type BookType = {
  id: string;
  title: string;
  slug: string;
  coverImage?: { url: string } | null;
  rating: number;
  ratingsCount: number;
};
