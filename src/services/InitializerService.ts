import type { Park } from "@/services/models/park";
import { toPark } from "@/services/park-mapper";
import { ParkService } from "@/services/ParkService";

// Data loaded once at startup
let parks: Park[] = [];

// Shared promise so concurrent callers (e.g. React StrictMode running effects
// twice in development) trigger only one set of API calls.
let initPromise: Promise<void> | null = null;

export const InitializerService = {
  /** Runs the startup API calls. Safe to call more than once. */
  initialize(): Promise<void> {
    if (!initPromise) {
      initPromise = ParkService.getParks()
        .then((response) => {
          parks = response.data.map(toPark);
        })
        .catch((error: unknown) => {
          // Clear the cached promise so a retry makes a fresh request
          initPromise = null;
          throw error;
        });
    }
    return initPromise;
  },

  /** Parks loaded during initialization. Empty until initialize() resolves. */
  getParks(): Park[] {
    return parks;
  },
};
