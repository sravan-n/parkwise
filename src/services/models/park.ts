export type ParkActivity =
  | "hiking"
  | "camping"
  | "fishing"
  | "biking"
  | "wildlife"
  | "photography";

export interface Park {
  id: string;
  name: string;
  state: string;
  imageUrl?: string;
  activities?: ParkActivity[];
}
