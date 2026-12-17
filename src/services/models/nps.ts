// Response shapes for the National Park Service API (https://developer.nps.gov/api/v1).
// Based on a sample GET /parks response.

export interface NpsListResponse<T> {
  total: string;
  limit: string;
  start: string;
  data: T[];
}

export interface NpsNamedItem {
  id: string;
  name: string;
}

export interface NpsAddress {
  line1: string;
  line2: string;
  line3: string;
  city: string;
  stateCode: string;
  countryCode: string;
  provinceTerritoryCode: string;
  postalCode: string;
  type: string;
}

export interface NpsPhoneNumber {
  phoneNumber: string;
  description: string;
  extension: string;
  type: string;
}

export interface NpsEmailAddress {
  emailAddress: string;
  description: string;
}

export interface NpsContacts {
  phoneNumbers: NpsPhoneNumber[];
  emailAddresses: NpsEmailAddress[];
}

export interface NpsFee {
  cost: string;
  description: string;
  title: string;
}

export interface NpsImage {
  credit: string;
  altText: string;
  title: string;
  caption: string;
  url: string;
}

export interface NpsMultimedia {
  title: string;
  id: string;
  type: string;
  url: string;
}

export interface NpsWeeklyHours {
  sunday: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
}

export interface NpsHoursException {
  name: string;
  startDate: string;
  endDate: string;
  exceptionHours: NpsWeeklyHours;
}

export interface NpsOperatingHours {
  name: string;
  description: string;
  standardHours: NpsWeeklyHours;
  exceptions: NpsHoursException[];
}

export interface NpsPark {
  id: string;
  parkCode: string;
  fullName: string;
  name: string;
  designation: string;
  description: string;
  /** Comma-separated state codes, e.g. "ID,MT,WY". */
  states: string;
  /** Combined coordinates, e.g. "lat:44.59824417, long:-110.5471695". */
  latLong: string;
  url: string;
  directionsInfo: string;
  directionsUrl: string;
  weatherInfo: string;
  relevanceScore: number;
  activities: NpsNamedItem[];
  topics: NpsNamedItem[];
  addresses: NpsAddress[];
  contacts: NpsContacts;
  entranceFees: NpsFee[];
  entrancePasses: NpsFee[];
  images: NpsImage[];
  multimedia: NpsMultimedia[];
  operatingHours: NpsOperatingHours[];
  // Present in the sample response; marked optional until confirmed on every park
  featuredHours?: NpsOperatingHours[];
  superintendentName?: string;
  pressEmail?: string;
}
