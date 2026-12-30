import { SearchIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";
import { parkService } from "@/services/ParkService";
import type { ParkName } from "@/services/models/park-name";

export default function ParkSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const [listOpen, setListOpen] = useState(false);
  const [parkNames, setParkNames] = useState(parkService.getParkNames());
  const inputRef = useRef<HTMLInputElement>(null);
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

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = () => {
    setValue("");
    onOpenChange(false);
  };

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
        close();
        navigate(`/parks/${park.parkCode}`);
      }}
    >
      <ComboboxInput
        ref={inputRef}
        placeholder="Search park names"
        aria-label="Search park names"
        showTrigger={false}
        tabIndex={open ? 0 : -1}
        className={`overflow-hidden transition-[width,background-color,border-color] duration-200 ${
          open
            ? "w-full sm:w-56 [&_input]:pl-0"
            : "w-9 border-transparent bg-transparent dark:bg-transparent [&_input]:w-0 [&_input]:flex-none [&_input]:p-0"
        }`}
        onBlur={() => {
          // On mobile the blur fires when the keyboard closes, so only the X closes there.
          const isDesktop = window.matchMedia("(min-width: 640px)").matches;
          if (isDesktop && !value) onOpenChange(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <InputGroupAddon align="inline-start" className="pl-1">
          <InputGroupButton
            size="icon-sm"
            aria-label="Search"
            aria-expanded={open}
            onClick={() => onOpenChange(true)}
          >
            <SearchIcon />
          </InputGroupButton>
        </InputGroupAddon>
        {open && (
          <InputGroupAddon align="inline-end" className="pr-1 sm:hidden">
            <InputGroupButton
              size="icon-sm"
              aria-label="Close search"
              onClick={close}
            >
              <XIcon />
            </InputGroupButton>
          </InputGroupAddon>
        )}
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
