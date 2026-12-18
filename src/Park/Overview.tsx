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
import activitiesService from "@/services/ActivityService";
import type { Park } from "@/services/models/park";

// Number of placeholder slides shown until the park has real photos
const PLACEHOLDER_SLIDES = 3;

export default function Overview() {
  const park = useOutletContext<Park>();
  const photos = park.images
    .map((image) => image.url)
    .filter((url) => url.length > 0);
  const mailingAddress =
    park.addresses.find((address) => address.type === "Mailing") ??
    park.addresses[0];
  const addressLines = mailingAddress
    ? [
        mailingAddress.line1,
        mailingAddress.line2,
        mailingAddress.line3,
        [mailingAddress.city, mailingAddress.stateCode]
          .filter(Boolean)
          .join(", ")
          .concat(mailingAddress.postalCode ? ` ${mailingAddress.postalCode}` : ""),
      ].filter((line) => line.trim().length > 0)
    : [];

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
                    className="aspect-4/3 w-full rounded-2xl object-cover"
                  />
                </CarouselItem>
              ))
            : Array.from({ length: PLACEHOLDER_SLIDES }, (_, index) => (
                <CarouselItem key={index}>
                  <div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl bg-muted text-muted-foreground">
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
              {park.description}
            </CardDescription>

            {park.activities && park.activities.length > 0 && (
              <ul aria-label="Activities" className="mt-4 flex flex-wrap gap-2">
                {park.activities.map((activity) => {
                  const Icon = activitiesService.getActivityIcon(activity);
                  return (
                    <li key={activity}>
                      <Tooltip>
                        <TooltipTrigger
                          render={<span tabIndex={0} />}
                          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-muted/70"
                        >
                          <Icon className="size-5" aria-hidden="true" />
                          <span className="sr-only">{activity}</span>
                        </TooltipTrigger>
                        <TooltipContent>{activity}</TooltipContent>
                      </Tooltip>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        {addressLines.length > 0 && (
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
                  {addressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </address>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
