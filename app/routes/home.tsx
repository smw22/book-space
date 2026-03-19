import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Book Space App" },
    { name: "description", content: "Welcome to Book Space!" },
  ];
}

export default function Home() {
  return (
    <div>
      <h1 className="font-sans">Welcome to Book Space!</h1>
    </div>
  );
}
