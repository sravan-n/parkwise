import Autoplay from "embla-carousel-autoplay";
import { ImageIcon } from "lucide-react";
import { useOutletContext } from "react-router-dom";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ACTIVITY_ICONS } from "@/lib/activities";
import type { Park } from "@/services/models/park";

// Number of placeholder slides shown until the park has real photos
const PLACEHOLDER_SLIDES = 3;

export default function Overview() {
  const park = useOutletContext<Park>();
  const photos = park.photos ?? [];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Left half: photographs with auto slide */}
      <Carousel
        opts={{ loop: true }}
        plugins={[Autoplay({ delay: 4000, stopOnInteraction: false })]}
        className="w-full"
      >
        <CarouselContent>
          {photos.length > 0
            ? photos.map((src, index) => (
                <CarouselItem key={src}>
                  <img
                    src={src}
                    alt={`${park.name} photo ${index + 1}`}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                </CarouselItem>
              ))
            : Array.from({ length: PLACEHOLDER_SLIDES }, (_, index) => (
                <CarouselItem key={index}>
                  <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <ImageIcon className="size-10" aria-hidden="true" />
                  </div>
                </CarouselItem>
              ))}
        </CarouselContent>
      </Carousel>

      {/* Right half: about and contact info */}
      <div className="flex flex-col gap-4">
        <Card size="sm">
          <CardContent>
            <CardDescription className="text-xl leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </CardDescription>

            {park.activities && park.activities.length > 0 && (
              <ul aria-label="Activities" className="mt-4 flex flex-wrap gap-2">
                {park.activities.map((activity) => {
                  const { label, Icon } = ACTIVITY_ICONS[activity];
                  return (
                    <li key={activity}>
                      <Tooltip>
                        <TooltipTrigger
                          render={<span tabIndex={0} />}
                          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-muted/70"
                        >
                          <Icon className="size-5" aria-hidden="true" />
                          <span className="sr-only">{label}</span>
                        </TooltipTrigger>
                        <TooltipContent>{label}</TooltipContent>
                      </Tooltip>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        {park.contact && (
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Contact Info
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <div>
                <p className="font-medium">Mailing Address:</p>
                <address className="text-muted-foreground not-italic">
                  {park.contact.mailingAddress.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </address>
              </div>
              <div>
                <p className="font-medium">Phone:</p>
                <a
                  href={`tel:${park.contact.phone}`}
                  className="text-muted-foreground hover:underline"
                >
                  {park.contact.phone}
                </a>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
