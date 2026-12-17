import type { NpsPark } from "@/services/models/nps";
import type {
  Park,
  ParkActivity,
  ParkContact,
  ParkDesignation,
} from "@/services/models/park";
import { getStates } from "@/services/states";

const STATE_NAMES = new Map(getStates().map((state) => [state.key, state.value]));

// Checked in order; the first match wins
const DESIGNATION_RULES: [RegExp, ParkDesignation][] = [
  [/trail/i, "Historical Trail"],
  [/monument/i, "Monument"],
  [/historic site/i, "Historic Site"],
  [/recreation area/i, "Recreation Area"],
  [/seashore/i, "Seashore"],
  [/memorial/i, "Memorial"],
  [/park/i, "Park"],
  [/preserve/i, "Preserve"],
];

const ACTIVITY_RULES: [RegExp, ParkActivity][] = [
  [/hiking/i, "hiking"],
  [/camping/i, "camping"],
  [/fishing/i, "fishing"],
  [/biking|cycling/i, "biking"],
  [/wildlife/i, "wildlife"],
  [/photography/i, "photography"],
];

function toDesignation(designation: string): ParkDesignation | undefined {
  return DESIGNATION_RULES.find(([pattern]) => pattern.test(designation))?.[1];
}

function toActivities(names: string[]): ParkActivity[] {
  const result = new Set<ParkActivity>();
  for (const name of names) {
    for (const [pattern, activity] of ACTIVITY_RULES) {
      if (pattern.test(name)) result.add(activity);
    }
  }
  return [...result];
}

function toStateNames(codes: string): string {
  return codes
    .split(",")
    .map((code) => code.trim())
    .filter(Boolean)
    .map((code) => STATE_NAMES.get(code) ?? code)
    .join(", ");
}

function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10
    ? `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
    : phone;
}

function toContact(park: NpsPark): ParkContact | undefined {
  const address =
    park.addresses.find((item) => item.type === "Mailing") ?? park.addresses[0];
  const phone =
    park.contacts.phoneNumbers.find((item) => item.type === "Voice") ??
    park.contacts.phoneNumbers[0];

  if (!address && !phone) return undefined;

  const mailingAddress = address
    ? [
        address.line1,
        address.line2,
        address.line3,
        `${address.city}, ${address.stateCode} ${address.postalCode}`,
      ].filter((line) => line.trim() !== "")
    : [];

  return {
    mailingAddress,
    phone: phone ? formatPhone(phone.phoneNumber) : "",
  };
}

/** Converts an NPS API park into the app's Park model. */
export function toPark(park: NpsPark): Park {
  return {
    id: park.parkCode,
    name: park.fullName,
    state: toStateNames(park.states),
    description: park.description,
    designation: toDesignation(park.designation),
    imageUrl: park.images[0]?.url,
    imageAlt: park.images[0]?.altText,
    photos: park.images.map((image) => image.url),
    contact: toContact(park),
    activities: toActivities(park.activities.map((activity) => activity.name)),
  };
}
