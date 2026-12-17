import { LandmarkIcon, MapPinIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getDesignations } from "@/services/designations";
import { getStates } from "@/services/states";

// Placeholder until the user's live location is fetched
const CURRENT_STATE_KEY = "CA";

const stateItems = getStates().map((state) => ({
  label: state.value,
  value: state.key,
}));

const designationItems = [
  { label: "All designations", value: "all" },
  ...getDesignations().map((designation) => ({
    label: designation.value,
    value: designation.key,
  })),
];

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

      <Select items={designationItems} defaultValue="all">
        <SelectTrigger size="sm" aria-label="Designation" className="w-44">
          <LandmarkIcon />
          <SelectValue placeholder="Select a designation" />
        </SelectTrigger>
        <SelectContent>
          {designationItems.map((designation) => (
            <SelectItem key={designation.value} value={designation.value}>
              {designation.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
