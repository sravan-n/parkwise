import { MapPinIcon } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STATES } from "@/services/constants/states";
import { useStateContext } from "@/context/StateAndParksContext";


const stateItems = STATES.map((state) => ({
  label: state.value,
  value: state.key,
}));

export default function StateFilter() {
  const { stateCode, setStateCode } = useStateContext();

  return (
    <div className="flex items-center gap-2">
      <Select
        items={stateItems}
        value={stateCode}
        onValueChange={(value) => setStateCode(value ?? "")}
      >
        <SelectTrigger
          size="sm"
          aria-label="State"
          chevronClassName="size-3 sm:size-4"
          className="w-20 justify-between gap-1 px-2 text-xs sm:w-32 sm:px-3 sm:text-sm lg:w-40 [&_svg]:size-3 sm:[&_svg]:size-4"
        >
          <MapPinIcon className="size-3 sm:size-4" />
          <span className="sm:hidden">{stateCode || "All"}</span>
          <span className="hidden sm:inline">
            <SelectValue placeholder="Select a state" />
          </span>
        </SelectTrigger>
        <SelectContent align="start" sideOffset={8} className="max-h-80">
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
