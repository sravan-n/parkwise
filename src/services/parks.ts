import type { Park } from "@/services/models/park";

const PARKS: Park[] = [
  {
    id: "yellowstone",
    name: "Yellowstone National Park",
    state: "Wyoming",
    activities: ["hiking", "camping", "fishing"],
  },
  {
    id: "yosemite",
    name: "Yosemite National Park",
    state: "California",
    activities: ["hiking", "camping", "photography"],
  },
  {
    id: "grand-canyon",
    name: "Grand Canyon National Park",
    state: "Arizona",
    activities: ["hiking", "camping", "wildlife"],
  },
  {
    id: "zion",
    name: "Zion National Park",
    state: "Utah",
    activities: ["hiking", "biking"],
  },
  {
    id: "glacier",
    name: "Glacier National Park",
    state: "Montana",
    activities: ["hiking", "fishing", "wildlife"],
  },
  {
    id: "acadia",
    name: "Acadia National Park",
    state: "Maine",
    activities: ["hiking", "biking", "photography"],
  },
  {
    id: "denali",
    name: "Denali National Park",
    state: "Alaska",
    activities: ["wildlife", "camping"],
  },
  {
    id: "everglades",
    name: "Everglades National Park",
    state: "Florida",
    activities: ["fishing", "wildlife"],
  },
];

export function getParks(): Park[] {
  return PARKS;
}
