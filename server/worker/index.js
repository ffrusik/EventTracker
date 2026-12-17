import { getEvents } from "./services/eventService.js";
import { processEvents } from "./jobs/processEvents.js";
import { runWorkerOnce } from "./runWorker.js";

async function main() {
  console.log("Starting worker...");

  const events = await getEvents();

  for (const event of events) {
    await processEvents(event);
  }
}

while (true) {
  await runWorkerOnce().catch(console.error);
  console.log("Waiting for 15 minutes before next run...");
  await new Promise((resolve) => setTimeout(resolve, 15 * 60 * 1000));
}
