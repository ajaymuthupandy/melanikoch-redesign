import { cacheLife } from "next/cache";
import { courseDates } from "./content";

// Reads "today" once a day, so past courses drop off and the © year rolls over without a redeploy.
export async function getSchedule() {
  "use cache";
  cacheLife("days");

  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  return {
    upcoming: courseDates.filter((c) => c.end >= today),
    year: now.getFullYear(),
  };
}
