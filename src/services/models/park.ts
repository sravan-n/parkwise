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
  /** NPS park code, e.g. "yell". Used in the URL. */
  id: string;
  /** Full name, e.g. "Yellowstone National Park". */
  name: string;
  /** State names for display, e.g. "Idaho, Montana, Wyoming". */
  state: string;
  description: string;
  designation?: ParkDesignation;
  closed?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  photos?: string[];
  contact?: ParkContact;
  activities?: ParkActivity[];
}
