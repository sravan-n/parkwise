import { SearchIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

export default function ParkSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const close = () => {
    setValue("");
    onOpenChange(false);
  };

  return (
    <InputGroup
      className={`overflow-hidden transition-[width,background-color,border-color] duration-200 ${
        open
          ? "w-full sm:w-56"
          : "w-9 border-transparent bg-transparent dark:bg-transparent"
      }`}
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
      <InputGroupInput
        ref={inputRef}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search park names"
        aria-label="Search park names"
        tabIndex={open ? 0 : -1}
        className={open ? "pl-0" : "w-0 flex-none p-0"}
        onBlur={() => {
          // On mobile the blur fires when the keyboard closes, so only the X closes there.
          const isDesktop = window.matchMedia("(min-width: 640px)").matches;
          if (isDesktop && !value) onOpenChange(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      />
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
    </InputGroup>
  );
}
