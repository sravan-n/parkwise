import { ImageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface ParkCardProps {
  name: string;
  state: string;
  imageUrl?: string;
  imageAlt?: string;
}

export default function ParkCard({
  name,
  state,
  imageUrl,
  imageAlt,
}: ParkCardProps) {
  return (
    <article className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
      {/* Image: 80% of the card height */}
      <div className="min-h-0 flex-[4] bg-muted">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageAlt ?? name}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <ImageIcon className="size-8" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Footer: 20% of the card height. Name and state left, button right */}
      <div className="flex min-h-0 flex-1 items-center justify-between gap-3 px-4">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold">{name}</h2>
          <p className="truncate text-xs text-muted-foreground">{state}</p>
        </div>
        <Button size="sm" className="shrink-0">
          View Park
        </Button>
      </div>
    </article>
  );
}
