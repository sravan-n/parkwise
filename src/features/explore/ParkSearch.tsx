import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { InputGroupAddon } from "@/components/ui/input-group";
import { parkService } from "@/services/ParkService";
import type { ParkName } from "@/services/models/park-name";

export default function ParkSearch() {
  const [value, setValue] = useState("");
  const [listOpen, setListOpen] = useState(false);
  const [parkNames, setParkNames] = useState(parkService.getParkNames());
  const navigate = useNavigate();

  // Load the park names in the background; the search stays hidden until they arrive.
  useEffect(() => {
    if (parkNames.length > 0) return;
    let cancelled = false;
    parkService.callParkNamesApi().then(
      () => !cancelled && setParkNames(parkService.getParkNames()),
      () => undefined,
    );
    return () => {
      cancelled = true;
    };
  }, [parkNames.length]);

  if (parkNames.length === 0) return null;

  return (
    <Combobox
      items={parkNames}
      itemToStringLabel={(park: ParkName) => park.parkName}
      itemToStringValue={(park: ParkName) => park.parkCode}
      inputValue={value}
      onInputValueChange={setValue}
      open={listOpen && value.trim() !== ""}
      onOpenChange={setListOpen}
      onValueChange={(park: ParkName | null) => {
        if (!park) return;
        setValue("");
        navigate(`/parks/${park.parkCode}`);
      }}
    >
      <ComboboxInput
        placeholder="Search park names"
        aria-label="Search park names"
        showTrigger={false}
        className="w-[clamp(10rem,55vw,20rem)] pr-1 sm:w-56 [&_input]:pl-0"
      >
        <InputGroupAddon align="inline-start" className="pl-1">
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
      </ComboboxInput>
      <ComboboxContent align="end" className="min-w-72">
        <ComboboxEmpty>No parks found.</ComboboxEmpty>
        <ComboboxList>
          {(park: ParkName) => (
            <ComboboxItem key={park.parkCode} value={park}>
              {park.parkName}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
