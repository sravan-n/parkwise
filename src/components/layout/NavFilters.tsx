import { MapPinIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STATES } from "@/services/constants/states";

// Placeholder until the user's live location is fetched
const CURRENT_STATE_KEY = "CA";

const stateItems = STATES.map((state) => ({
  label: state.value,
  value: state.key,
}));

export default function NavFilters() {
  return (
    <div className="hidden items-center gap-2 lg:flex">
      <Select items={stateItems} defaultValue={CURRENT_STATE_KEY}>
        <SelectTrigger size="sm" aria-label="State" className="w-40">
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
    </div>
  );
}
