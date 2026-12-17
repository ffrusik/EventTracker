import { getEvents } from "./services/eventService.js";
import { processEvents } from "./jobs/processEvents.js";

let isRunning = false;

export async function runWorkerOnce() {
  if (isRunning) {
    console.log("Worker is already running. Skipping this run.");
    return;
  }

  isRunning = true;
  try {
    console.log("Worker run started", new Date().toLocaleTimeString());
    const events = await getEvents();
    for (const event of events) {
      await processEvents(event);
    }
    console.log("Worker run finished", new Date().toLocaleTimeString());
  } finally {
    isRunning = false;
  }
}
