import { useEffect, useState } from "react";

import type { Park } from "@/services/models/park";
import { parkService } from "@/services/ParkService";

export type ParkStatus = "loading" | "ready" | "not-found" | "error";

interface FetchResult {
  parkCode: string;
  park?: Park;
  failed?: boolean;
}

/**
 * Returns the park for a parkCode. Uses parks already in memory; when the park
 * isn't loaded (e.g. after a page reload), fetches it from the API by parkCode.
 */
export function usePark(parkCode: string): { status: ParkStatus; park?: Park } {
  const [result, setResult] = useState<FetchResult | null>(null);
  const cached = parkService.findPark(parkCode);

  useEffect(() => {
    if (!parkCode || parkService.findPark(parkCode)) return;

    let cancelled = false;
    parkService.getParkByCode(parkCode).then(
      (park) => {
        if (!cancelled) setResult({ parkCode, park });
      },
      () => {
        if (!cancelled) setResult({ parkCode, failed: true });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [parkCode]);

  if (cached) return { status: "ready", park: cached };
  if (!parkCode) return { status: "not-found" };
  if (result?.parkCode !== parkCode) return { status: "loading" };
  if (result.failed) return { status: "error" };
  return result.park
    ? { status: "ready", park: result.park }
    : { status: "not-found" };
}
