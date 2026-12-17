export type ParkActivity =
  | "hiking"
  | "camping"
  | "fishing"
  | "biking"
  | "wildlife"
  | "photography";

export type ParkDesignation =
  | "Park"
  | "Historical Trail"
  | "Monument"
  | "Historic Site"
  | "Recreation Area"
  | "Preserve"
  | "Seashore"
  | "Memorial";

export interface Park {
  id: string;
  name: string;
  state: string;
  designation?: ParkDesignation;
  imageUrl?: string;
  activities?: ParkActivity[];
}
