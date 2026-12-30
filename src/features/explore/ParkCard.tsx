import { ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";

export interface ParkCardProps {
  parkCode: string;
  name: string;
  state: string;
  designation?: string;
  image?: { url: string; alt: string };
  imageUrl?: string;
  imageAlt?: string;
  activities?: string[];
}

export default function ParkCard({
  parkCode,
  name,
  state,
  designation,
  image,
  activities,
}: ParkCardProps) {
  return (
    <Link
      to={`/parks/${parkCode}`}
      aria-label={`Explore ${name}`}
      className="block min-w-0"
    >
      <Card className="aspect-4/3 w-full min-w-0 max-w-full gap-0 py-0 transition-colors hover:bg-muted/50">
        {/* Image: 80% of the card height */}
        <div className="relative min-h-0 flex-4 bg-muted">
          {image?.url ? (
            <img
              src={image.url}
              alt={image.alt ?? name}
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
            <Badge variant="secondary" className="absolute top-2 left-2">
              {designation}
            </Badge>
          )}
        </div>

        {/* Footer: 20% of the card height. Name and state left, button right */}
        <CardFooter className="min-h-0 flex-1 justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="truncate text-sm font-semibold">
              {name}
            </CardTitle>
            <CardDescription className="truncate text-xs">
              {state}
            </CardDescription>
          </div>
          <Button
            size="sm"
            className="pointer-events-none shrink-0"
            tabIndex={-1}
          >
            Explore
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
