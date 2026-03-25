import { Form } from "react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";

const moods = [
  "Emotional",
  "Dark",
  "Funny",
  "Sad",
  "Relaxing",
  "Tense",
  "Mysterious",
  "Reflective",
  "Hopeful",
  "Adventurous",
];

export default function SearchFilter() {
  return (
    <Accordion type="single" defaultValue="item-1" className="gap-2">
      <AccordionItem value="item-1">
        <AccordionTrigger className="font-semibold text-lg">
          Books by Mood
        </AccordionTrigger>
        <AccordionContent>
          <Form>
            <div className="grid grid-cols-2 gap-2">
              {moods.map((mood) => (
                <div>
                  <input
                    key={mood}
                    id={mood}
                    type="checkbox"
                    name="q"
                    value={mood}
                  />
                  <label htmlFor={mood} className="ml-2 text-sm">
                    {mood}
                  </label>
                </div>
              ))}
            </div>

            <div className="w-full m-auto justify-center flex gap-2 p-4">
              <button
                type="submit"
                className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
              >
                Apply Filters
              </button>
              <button
                type="button"
                className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center"
              >
                Clear Filters
              </button>
            </div>
          </Form>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger className="font-semibold text-lg">
          Books by Release year
        </AccordionTrigger>
        <AccordionContent>
          <Form className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="releaseBefore"
                  className="mb-1 block text-sm font-medium text-black/70"
                >
                  Before:
                </label>
                <input
                  type="number"
                  name="releaseBefore"
                  id="releaseBefore"
                  placeholder="2008"
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>

              <div>
                <label
                  htmlFor="releaseAfter"
                  className="mb-1 block text-sm font-medium text-black/70"
                >
                  After:
                </label>
                <input
                  type="number"
                  name="releaseAfter"
                  id="releaseAfter"
                  placeholder="2008"
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>

              <div>
                <label
                  htmlFor="releaseExact"
                  className="mb-1 block text-sm font-medium text-black/70"
                >
                  Exact year:
                </label>
                <input
                  type="number"
                  name="releaseExact"
                  id="releaseExact"
                  placeholder="2008"
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>
            </div>

            <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
              <button
                type="submit"
                className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
              >
                Apply Filters
              </button>
              <button
                type="button"
                className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center"
              >
                Clear Filters
              </button>
            </div>
          </Form>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger className="font-semibold text-lg">
          Books by Number of Pages
        </AccordionTrigger>
        <AccordionContent>
          <Form className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pagesMin"
                  className="mb-1 block text-sm font-medium text-black/70"
                >
                  More than:
                </label>
                <input
                  type="number"
                  name="pagesMin"
                  id="pagesMin"
                  placeholder="100"
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>

              <div>
                <label
                  htmlFor="pagesMax"
                  className="mb-1 block text-sm font-medium text-black/70"
                >
                  Less than:
                </label>
                <input
                  type="number"
                  name="pagesMax"
                  id="pagesMax"
                  placeholder="100"
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
              <button
                type="submit"
                className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
              >
                Apply Filters
              </button>
              <button
                type="button"
                className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center"
              >
                Clear Filters
              </button>
            </div>
          </Form>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
