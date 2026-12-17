import type { Park, ParkContact } from "@/services/models/park";

// Sample contact info shared by all parks until real data is available
const SAMPLE_CONTACT: ParkContact = {
  mailingAddress: ["P.O. Box 170", "Moose, WY 83012"],
  phone: "307-739-3399",
};

const PARKS: Park[] = [
  {
    id: "yellowstone",
    name: "Yellowstone National Park",
    state: "Wyoming",
    designation: "Park",
    activities: ["hiking", "camping", "fishing"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "yosemite",
    name: "Yosemite National Park",
    state: "California",
    designation: "Monument",
    activities: ["hiking", "camping", "photography"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "grand-canyon",
    name: "Grand Canyon National Park",
    state: "Arizona",
    designation: "Historic Site",
    activities: ["hiking", "camping", "wildlife"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "zion",
    name: "Zion National Park",
    state: "Utah",
    designation: "Recreation Area",
    activities: ["hiking", "biking"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "glacier",
    name: "Glacier National Park",
    state: "Montana",
    designation: "Preserve",
    closed: true,
    activities: ["hiking", "fishing", "wildlife"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "acadia",
    name: "Acadia National Park",
    state: "Maine",
    designation: "Seashore",
    activities: ["hiking", "biking", "photography"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "denali",
    name: "Denali National Park",
    state: "Alaska",
    designation: "Historical Trail",
    closed: true,
    activities: ["wildlife", "camping"],
    contact: SAMPLE_CONTACT,
  },
  {
    id: "everglades",
    name: "Everglades National Park",
    state: "Florida",
    designation: "Memorial",
    closed: true,
    activities: ["fishing", "wildlife"],
    contact: SAMPLE_CONTACT,
  },
];

export function getParks(): Park[] {
  return PARKS;
}

export function getPark(id: string): Park | undefined {
  return PARKS.find((park) => park.id === id);
}
