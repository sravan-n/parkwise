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

export interface ParkContact {
  mailingAddress: string[];
  phone: string;
}

export interface Park {
  id: string;
  name: string;
  state: string;
  designation?: ParkDesignation;
  closed?: boolean;
  imageUrl?: string;
  photos?: string[];
  contact?: ParkContact;
  activities?: ParkActivity[];
}
