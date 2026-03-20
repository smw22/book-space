import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Book Space App" },
    { name: "description", content: "Welcome to Book Space!" },
  ];
}

export default function Home() {
  return (
    <main className="flex flex-col items-center max-w-5xl mx-auto">
      <section className="w-full flex flex-col gap-20 justify-center items-center px-8 py-16">
        <h1 className="font-serif text-2xl">
          Dive in with Book Space, where books meet connection
        </h1>
        <img src="/logo.png" alt="Book Space Logo" width={250} />

        <div className="flex flex-col gap-4 w-full md:w-fit md:flex-row justify-center items-center">
          <Link
            to="/onboarding"
            className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="font-sans font-semibold border-2 border-primary-brown text-primary-brown px-4 py-2 rounded w-full md:w-fit text-center"
          >
            Login
          </Link>
        </div>
      </section>

      <section className="w-full flex flex-col justify-center items-center px-8 py-16">
        <img src="/artwork/studying.png" alt="Studying illustration" />
        <h2 className="font-serif text-xl">
          Personalized Book Recommendations
        </h2>
        <p className="text-sm md:text-base text-center">
          Tell us what you like, and we'll do the rest. Get handpicked
          recommendations based on your favorite genres and reading habits.
        </p>
      </section>

      <section className="w-full flex flex-col justify-center items-center px-8 py-16">
        <img src="/artwork/reflecting.png" alt="Reflecting illustration" />
        <h2 className="font-serif text-xl">Join the Conversation</h2>
        <p className="text-sm md:text-base text-center">
          Chat about the books you love, share reviews, and join book clubs with
          a community of passionate readers.
        </p>
      </section>

      <section className="w-full flex flex-col justify-center items-center px-8 py-16 gap-8">
        <div className="flex flex-col justify-center items-center">
          <img src="/artwork/messy.png" alt="Messy illustration" />
          <h2 className="font-serif text-xl">Track Your Reading Journey</h2>
          <p className="text-sm md:text-base text-center">
            Set reading goals, track your progress, and keep a record of every
            book you've finished, because every chapter counts.
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-fit md:flex-row justify-center items-center">
          <Link
            to="/onboarding"
            className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="font-sans font-semibold border-2 border-primary-brown text-primary-brown px-4 py-2 rounded w-full md:w-fit text-center"
          >
            Login
          </Link>
        </div>
      </section>
    </main>
  );
}
