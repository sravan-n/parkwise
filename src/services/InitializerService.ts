import { parkService } from "@/services/ParkService";

// Keep initialization promises by state so concurrent callers for the same
// state share a request, while a state change can start a new request.
const initPromises = new Map<string, Promise<void>>();

function normalizeStateCode(stateCode?: string): string {
  return stateCode?.trim().toUpperCase() ?? "";
}

export const InitializerService = {
  /** Runs the startup API calls. Safe to call more than once. */
  initialize(stateCode?: string): Promise<void> {
    const normalizedStateCode = normalizeStateCode(stateCode);
    const existingPromise = initPromises.get(normalizedStateCode);
    if (existingPromise) {
      return existingPromise;
    }

    const promise =
      parkService.parksData.length > 0 &&
      parkService.loadedStateCode === normalizedStateCode
        ? Promise.resolve()
        : parkService.callParksApi(normalizedStateCode);

    const trackedPromise = promise.then(
      () => {
        initPromises.delete(normalizedStateCode);
      },
      (error: unknown) => {
        initPromises.delete(normalizedStateCode);
        throw error;
      },
    );
    initPromises.set(normalizedStateCode, trackedPromise);
    return trackedPromise;
  }
};
