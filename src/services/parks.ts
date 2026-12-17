import type { Park } from "@/services/models/park";

const PARKS: Park[] = [
  {
    id: "yellowstone",
    name: "Yellowstone National Park",
    state: "Wyoming",
    designation: "Park",
    activities: ["hiking", "camping", "fishing"],
  },
  {
    id: "yosemite",
    name: "Yosemite National Park",
    state: "California",
    designation: "Monument",
    activities: ["hiking", "camping", "photography"],
  },
  {
    id: "grand-canyon",
    name: "Grand Canyon National Park",
    state: "Arizona",
    designation: "Historic Site",
    activities: ["hiking", "camping", "wildlife"],
  },
  {
    id: "zion",
    name: "Zion National Park",
    state: "Utah",
    designation: "Recreation Area",
    activities: ["hiking", "biking"],
  },
  {
    id: "glacier",
    name: "Glacier National Park",
    state: "Montana",
    designation: "Preserve",
    activities: ["hiking", "fishing", "wildlife"],
  },
  {
    id: "acadia",
    name: "Acadia National Park",
    state: "Maine",
    designation: "Seashore",
    activities: ["hiking", "biking", "photography"],
  },
  {
    id: "denali",
    name: "Denali National Park",
    state: "Alaska",
    designation: "Historical Trail",
    activities: ["wildlife", "camping"],
  },
  {
    id: "everglades",
    name: "Everglades National Park",
    state: "Florida",
    designation: "Memorial",
    activities: ["fishing", "wildlife"],
  },
];

export function getParks(): Park[] {
  return PARKS;
}
