import type { ParkDesignation } from "@/services/models/park";

export interface Designation {
  key: ParkDesignation;
  value: string;
}

// Hard-coded for now; replace with API data later
const DESIGNATIONS: Designation[] = [
  { key: "Park", value: "Park" },
  { key: "Historical Trail", value: "Historical Trail" },
  { key: "Monument", value: "Monument" },
  { key: "Historic Site", value: "Historic Site" },
  { key: "Recreation Area", value: "Recreation Area" },
  { key: "Preserve", value: "Preserve" },
  { key: "Seashore", value: "Seashore" },
  { key: "Memorial", value: "Memorial" },
];

export function getDesignations(): Designation[] {
  return DESIGNATIONS;
}
