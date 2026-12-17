import { MapPinIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getStates } from "@/services/states";

// Placeholder until the user's live location is fetched
const CURRENT_STATE_KEY = "CA";

const stateItems = getStates().map((state) => ({
  label: state.value,
  value: state.key,
}));

const activityItems = [
  { label: "All activities", value: "all" },
  { label: "Hiking", value: "hiking" },
  { label: "Camping", value: "camping" },
  { label: "Fishing", value: "fishing" },
  { label: "Biking", value: "biking" },
  { label: "Wildlife viewing", value: "wildlife" },
  { label: "Photography", value: "photography" },
];

export default function ExploreFilter() {
  return (
    <Card
      size="sm"
      className="glass sticky top-0 z-40 shrink-0 border-white/30 bg-background/60 shadow-lg ring-1 ring-black/5 backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:ring-white/5"
    >
      <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-xl font-semibold">
            Find your next adventure
          </CardTitle>
          <CardDescription>
            Discover incredible national parks, plan your trip, and make
            unforgettable memories.
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select items={stateItems} defaultValue={CURRENT_STATE_KEY}>
            <SelectTrigger size="sm" aria-label="State" className="w-44">
              <MapPinIcon />
              <SelectValue placeholder="Select a state" />
            </SelectTrigger>
            <SelectContent>
              {stateItems.map((state) => (
                <SelectItem key={state.value} value={state.value}>
                  {state.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select items={activityItems} defaultValue="all">
            <SelectTrigger size="sm" aria-label="Activity" className="w-44">
              <SelectValue placeholder="Select an activity" />
            </SelectTrigger>
            <SelectContent>
              {activityItems.map((activity) => (
                <SelectItem key={activity.value} value={activity.value}>
                  {activity.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
