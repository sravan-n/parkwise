import { CopyrightIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full shrink-0 px-4 pb-4 sm:px-6 lg:px-8">
      <div className="glass flex items-center gap-1.5 px-4 py-4 text-sm text-muted-foreground">
        <CopyrightIcon className="size-4" aria-hidden="true" />
        <span>{new Date().getFullYear()} Parkwise. Licensed under the MIT License.</span>
      </div>
    </footer>
  );
}
