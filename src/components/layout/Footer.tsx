import { CopyrightIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full shrink-0 px-4 pb-2 sm:px-6 sm:pb-4 lg:px-8">
      <div className="glass flex items-center gap-1.5 px-4 py-2 text-xs text-muted-foreground sm:py-4 sm:text-sm">
        <CopyrightIcon className="size-3 sm:size-4" aria-hidden="true" />
        <span>
          {new Date().getFullYear()} Parkwise. Licensed under the MIT License.
        </span>
      </div>
    </footer>
  );
}
