import { InitializerService } from "@/services/InitializerService";
import type { Park } from "@/services/models/park";

/** Parks loaded from the NPS API at startup. */
export function getParks(): Park[] {
  return InitializerService.getParks();
}

export function getPark(id: string): Park | undefined {
  return getParks().find((park) => park.id === id);
}
