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
    <div className="hidden items-center gap-2 lg:flex">
      <Select
        items={stateItems}
        value={stateCode}
        onValueChange={(value) => setStateCode(value ?? "")}
      >
        <SelectTrigger size="sm" aria-label="State" className="w-40">
          <MapPinIcon />
          <SelectValue placeholder="Select a state" />
        </SelectTrigger>
        <SelectContent className="max-h-80">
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
