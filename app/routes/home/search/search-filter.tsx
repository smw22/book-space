import { Form, Link, useSearchParams } from "react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";

const moods = [
  "emotional",
  "dark",
  "funny",
  "sad",
  "relaxing",
  "tense",
  "mysterious",
  "reflective",
  "hopeful",
  "adventurous",
];

export default function SearchFilter() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";

  return (
    <Form key={searchParams.toString()} method="get" role="search">
      {/* To hide the filters section if there is a search query */}
      <input type="hidden" name="q" value={q} />

      <Accordion type="multiple" defaultValue={["item-1"]} className="gap-2">
        <AccordionItem value="item-1">
          <AccordionTrigger className="font-semibold text-lg">
            Books by Mood
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2">
              {moods.map((mood) => (
                <div>
                  <input
                    key={mood}
                    id={mood}
                    type="checkbox"
                    name="moods"
                    value={mood}
                    defaultChecked={searchParams.getAll("moods").includes(mood)}
                  />
                  <label htmlFor={mood} className="ml-2 text-sm">
                    {mood.charAt(0).toUpperCase() + mood.slice(1)}
                  </label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger className="font-semibold text-lg">
            Books by Release year
          </AccordionTrigger>
          <AccordionContent>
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
                  placeholder="2020"
                  defaultValue={searchParams.get("releaseBefore") ?? ""}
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
                  placeholder="1996"
                  defaultValue={searchParams.get("releaseAfter") ?? ""}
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
                  placeholder="2007"
                  defaultValue={searchParams.get("releaseExact") ?? ""}
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
          <AccordionTrigger className="font-semibold text-lg">
            Books by Number of Pages
          </AccordionTrigger>
          <AccordionContent>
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
                  placeholder="200"
                  defaultValue={searchParams.get("pagesMin") ?? ""}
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
                  placeholder="800"
                  defaultValue={searchParams.get("pagesMax") ?? ""}
                  className="h-11 w-full rounded-lg border border-black/20 bg-secondary-grey-1 px-3 text-base text-black placeholder:text-black/45 outline-none focus:border-primary-brown"
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
        <button
          type="submit"
          className="font-sans font-semibold bg-primary-brown text-white px-4 py-2 rounded w-full md:w-fit text-center"
        >
          Apply Filters
        </button>
        {/* TODO - wrap form fields in a react hook at then clear filters by resetting their values to default */}
        <div className="font-sans font-semibold bg-secondary-grey-3 text-black px-4 py-2 rounded w-full md:w-fit text-center">
          <Link to="/home/search">Clear Filters</Link>
        </div>
      </div>
    </Form>
  );
}
