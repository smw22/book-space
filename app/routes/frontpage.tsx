import { Link } from "react-router";
import type { Route } from "./+types/frontpage";
import FrontpageFooter from "../components/frontpageFooter";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Book Space App" },
    { name: "description", content: "Welcome to Book Space!" },
  ];
}

// TODO - Make onboarding steps

export default function Frontpage() {
  return (
    <main className="flex flex-col items-center max-w-5xl mx-auto md:shadow-lg">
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
        <img
          src="/artwork/studying.png"
          alt="Studying illustration"
          width={350}
        />
        <h2 className="font-serif text-xl">
          Personalized Book Recommendations
        </h2>
        <p className="text-sm md:text-base text-center">
          Tell us what you like, and we'll do the rest. Get handpicked
          recommendations based on your favorite genres and reading habits.
        </p>
      </section>

      <section className="w-full flex flex-col justify-center items-center px-8 py-16">
        <img
          src="/artwork/reflecting.png"
          alt="Reflecting illustration"
          width={350}
        />
        <h2 className="font-serif text-xl">Join the Conversation</h2>
        <p className="text-sm md:text-base text-center">
          Chat about the books you love, share reviews, and join book clubs with
          a community of passionate readers.
        </p>
      </section>

      <section className="w-full flex flex-col justify-center items-center px-8 py-16">
        <div className="flex flex-col justify-center items-center">
          <img src="/artwork/messy.png" alt="Messy illustration" width={350} />
          <h2 className="font-serif text-xl">Track Your Reading Journey</h2>
          <p className="text-sm md:text-base text-center">
            Set reading goals, track your progress, and keep a record of every
            book you've finished, because every chapter counts.
          </p>
        </div>
      </section>

      <section className="w-full flex flex-col justify-center items-center px-8 py-16 mb-20 gap-8">
        {/* TODO - add book covers from database, improve the layout by mapping random covers and make it look nicer */}
        <div className="flex flex-col justify-center items-center">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <img
              src="https://assets.hardcover.app/book_mappings/7332844/702879986b75f035349c34acad3d94f88bb737ed.jpeg"
              alt="Book Cover"
              width={100}
            />
            <img
              src="https://assets.hardcover.app/book_mappings/7332585/6e1c88b9a08b218821f23440bae0e0d500785656.jpeg"
              alt="Book Cover"
              width={100}
            />
            <img
              src="https://assets.hardcover.app/editions/30390608/6f1556b0-7613-4243-bc8f-078106dd20eb-ddark.jpg"
              alt="Book Cover"
              width={100}
            />
            <img
              src="https://assets.hardcover.app/editions/3509075/5156442469290046.jpg"
              alt="Book Cover"
              width={100}
            />
            <img
              src="https://assets.hardcover.app/external_data/60664403/0881a67b719a0863beb26a08199d1723af4770d4.jpeg"
              alt="Book Cover"
              width={100}
            />
            <img
              src="https://assets.hardcover.app/editions/31440031/2656702344248112.jpg"
              alt="Book Cover"
              width={100}
            />
          </div>

          <h2 className="font-serif text-2xl">
            Dive in with Book Space, where books meet connection
          </h2>
        </div>
        <div className="flex flex-col gap-4 w-full md:w-fit md:flex-row justify-center items-center">
          <Link
            to="/onboarding"
            className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
          >
            Create account
          </Link>
          <Link
            to="/home"
            className="font-sans font-semibold border-2 border-primary-brown text-primary-brown px-4 py-2 rounded w-full md:w-fit text-center"
          >
            Explore the app first
          </Link>
        </div>
      </section>

      {/* TODO - replace letters with logos */}
      <FrontpageFooter />
    </main>
  );
}
