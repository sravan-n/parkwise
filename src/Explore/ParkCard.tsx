import {
  BikeIcon,
  BinocularsIcon,
  CameraIcon,
  FishIcon,
  FootprintsIcon,
  ImageIcon,
  TentIcon,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ParkActivity, ParkDesignation } from "@/services/models/park";

const ACTIVITY_ICONS: Record<
  ParkActivity,
  { label: string; Icon: LucideIcon }
> = {
  hiking: { label: "Hiking", Icon: FootprintsIcon },
  camping: { label: "Camping", Icon: TentIcon },
  fishing: { label: "Fishing", Icon: FishIcon },
  biking: { label: "Biking", Icon: BikeIcon },
  wildlife: { label: "Wildlife viewing", Icon: BinocularsIcon },
  photography: { label: "Photography", Icon: CameraIcon },
};
export interface ParkCardProps {
  name: string;
  state: string;
  designation?: ParkDesignation;
  imageUrl?: string;
  imageAlt?: string;
  activities?: ParkActivity[];
}

export default function ParkCard({
  name,
  state,
  designation,
  imageUrl,
  imageAlt,
  activities,
}: ParkCardProps) {
  return (
    <Card className="aspect-[4/3] w-full gap-0 py-0">
      {/* Image: 80% of the card height */}
      <div className="relative min-h-0 flex-[4] bg-muted">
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

        {/* Optional designation badge, top-left of the image */}
        {designation && (
          <Badge variant="outline" className="absolute top-2 left-2">
            {designation}
          </Badge>
        )}

        {/* Optional activity icons, overlaid on the bottom of the image */}
        {activities && activities.length > 0 && (
          <ul
            aria-label="Activities"
            className="absolute inset-x-2 bottom-2 flex flex-wrap gap-1.5"
          >
            {activities.map((activity) => {
              const { label, Icon } = ACTIVITY_ICONS[activity];
              return (
                <li key={activity}>
                  <Tooltip>
                    <TooltipTrigger
                      render={<span tabIndex={0} />}
                      className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-background/70 text-foreground shadow-sm ring-1 ring-black/5 backdrop-blur-md transition-colors hover:bg-background/90"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                      <span className="sr-only">{label}</span>
                    </TooltipTrigger>
                    <TooltipContent>{label}</TooltipContent>
                  </Tooltip>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Footer: 20% of the card height. Name and state left, button right */}
      <CardFooter className="min-h-0 flex-1 justify-between gap-3">
        <div className="min-w-0">
          <CardTitle className="truncate text-sm font-semibold">
            {name}
          </CardTitle>
          <CardDescription className="truncate text-xs">{state}</CardDescription>
        </div>
        <Button size="sm" className="shrink-0">
          View Park
        </Button>
      </CardFooter>
    </Card>
  );
}
