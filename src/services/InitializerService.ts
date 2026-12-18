import { parkService } from "@/services/ParkService";

// Shared promise so concurrent callers (e.g. React StrictMode running effects
// twice in development) trigger only one set of API calls.
let initPromise: Promise<void> | null = null;

export const InitializerService = {
  /** Runs the startup API calls. Safe to call more than once. */
  initialize(stateCode?: string): Promise<void> {
    if (initPromise) {
      return initPromise;
    }

    initPromise = (
      parkService.parksData.length > 0
        ? Promise.resolve()
        : parkService.callParksApi(stateCode)
    ).catch((error: unknown) => {
      initPromise = null;
      throw error;
    });

    return initPromise;
  }
};
