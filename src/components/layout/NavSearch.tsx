// TODO: Search is on hold and not used anywhere. Re-wire it into a navbar (e.g. via Nav `actions`) when we pick it up.
import { SearchIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { STATES, type State } from "@/services/constants/states";

const states = STATES;

export default function NavSearch() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <>
      <div
        className={`overflow-hidden transition-[width,padding] duration-200 ${
          open ? "-my-1 w-44 p-1 sm:w-64" : "w-0"
        }`}
      >
        <Combobox
          items={states}
          itemToStringLabel={(state: State) => state.value}
          itemToStringValue={(state: State) => state.key}
          inputValue={value}
          onInputValueChange={setValue}
          openOnInputClick
        >
          <ComboboxInput
            ref={inputRef}
            placeholder="Search states..."
            aria-label="Search states"
            showTrigger={false}
            tabIndex={open ? 0 : -1}
            onBlur={() => {
              if (!value) setOpen(false);
            }}
          />
          <ComboboxContent className="min-w-64">
            <ComboboxEmpty>No states found.</ComboboxEmpty>
            <ComboboxList>
              {(state: State) => (
                <ComboboxItem key={state.key} value={state}>
                  {state.value}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Search"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <SearchIcon />
      </Button>
    </>
  );
}
