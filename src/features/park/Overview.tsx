import Autoplay from "embla-carousel-autoplay";
import { ImageIcon } from "lucide-react";
import { useOutletContext } from "react-router-dom";

import { Card, CardContent, CardDescription } from "@/components/ui/card";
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

// Formats 10-digit US numbers as (808) 572-4400; leaves other formats as sent
function formatPhone(phoneNumber: string): string {
  const digits = phoneNumber.replace(/\D/g, "");
  return digits.length === 10
    ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
    : phoneNumber;
}
export default function Overview() {
  const park = useOutletContext<Park>();
  const photos = park.images
    .map((image) => image.url)
    .filter((url) => url.length > 0);
  // One entry per distinct address; identical addresses share one entry,
  // e.g. "Physical & Mailing"
  const addresses = park.addresses.reduce<{ label: string; text: string }[]>(
    (result, address) => {
      const cityLine = [address.city, address.stateCode]
        .filter(Boolean)
        .join(", ")
        .concat(address.postalCode ? ` ${address.postalCode}` : "");
      const text = [address.line1, address.line2, address.line3, cityLine]
        .filter((line) => line.trim().length > 0)
        .join("\n");
      if (!text) return result;

      const type = address.type || "Other";
      const existing = result.find((item) => item.text === text);
      if (existing) {
        existing.label = `${existing.label} & ${type}`;
      } else {
        result.push({ label: type, text });
      }
      return result;
    },
    [],
  );
  const phoneNumbers = park.contacts.phoneNumbers.filter(
    (phone) => phone.phoneNumber.trim().length > 0,
  );
  const emailAddresses = park.contacts.emailAddresses.filter(
    (email) => email.emailAddress.trim().length > 0,
  );
  const hasContactInfo =
    addresses.length > 0 || phoneNumbers.length > 0 || emailAddresses.length > 0;
  return (
    <div className="grid gap-4 md:h-full md:grid-cols-2 md:grid-rows-[minmax(0,1fr)]">
      <Carousel
        opts={{ loop: true }}
        plugins={[Autoplay({ delay: 4000, stopOnInteraction: false })]}
        className="md:h-full md:*:data-[slot=carousel-content]:h-full"
      >
        <CarouselContent className="md:h-full">
          {photos.length > 0 ? (
            photos.map((src, index) => (
              <CarouselItem key={src} className="md:h-full">
                <img
                  src={src}
                  alt={`${park.name} photo ${index + 1}`}
                  className="aspect-4/3 w-full rounded-2xl object-cover md:aspect-auto md:h-full"
                />
              </CarouselItem>
            ))
          ) : (
            <CarouselItem className="md:h-full">
              <div className="flex aspect-4/3 items-center justify-center rounded-2xl bg-muted text-muted-foreground md:aspect-auto md:h-full">
                <ImageIcon className="size-10" aria-hidden="true" />
              </div>
            </CarouselItem>
          )}
        </CarouselContent>
      </Carousel>

      <Card size="sm" className="md:h-full">
        <CardContent className="flex flex-col gap-5 md:min-h-0 md:overflow-y-auto">
          {park.description && (
            <section className="flex flex-col gap-1.5">
              <h2 className="text-lg font-semibold">About</h2>
              <CardDescription className="text-base leading-relaxed">
                {park.description}
              </CardDescription>
            </section>
          )}

          {park.directionsInfo && (
            <section className="flex flex-col gap-1.5">
              <h2 className="text-lg font-semibold">Directions</h2>
              <CardDescription className="text-base leading-relaxed">
                {park.directionsInfo}
              </CardDescription>
            </section>
          )}

          {park.activities.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold">Activities</h2>
              <ul aria-label="Activities" className="flex flex-wrap gap-2">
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
            </section>
          )}

          {park.weatherInfo && (
            <section className="flex flex-col gap-1.5">
              <h2 className="text-lg font-semibold">Weather</h2>
              <CardDescription className="text-base leading-relaxed">
                {park.weatherInfo}
              </CardDescription>
            </section>
          )}

          {hasContactInfo && (
            <section className="flex flex-col gap-1.5">
              <h2 className="text-lg font-semibold">Contact Info</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {addresses.map((address) => (
                  <div key={address.text}>
                    <p className="text-sm font-medium">
                      {address.label} Address
                    </p>
                    <address className="text-sm whitespace-pre-line text-muted-foreground not-italic">
                      {address.text}
                    </address>
                  </div>
                ))}

                {phoneNumbers.length > 0 && (
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <ul className="text-sm text-muted-foreground">
                      {phoneNumbers.map((phone) => (
                        <li key={`${phone.type}-${phone.phoneNumber}`}>
                          {phone.type && <span>{phone.type}: </span>}
                          {phone.type === "Fax" ? (
                            formatPhone(phone.phoneNumber)
                          ) : (
                            <a
                              href={`tel:${phone.phoneNumber.replace(/[^\d+]/g, "")}`}
                              className="hover:underline"
                            >
                              {formatPhone(phone.phoneNumber)}
                            </a>
                          )}
                          {phone.extension && <span> ext. {phone.extension}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {emailAddresses.length > 0 && (
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <ul className="text-sm text-muted-foreground">
                      {emailAddresses.map((email) => (
                        <li key={email.emailAddress}>
                          <a
                            href={`mailto:${email.emailAddress}`}
                            className="break-all hover:underline"
                          >
                            {email.emailAddress}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}
        </CardContent>
      </Card>
    </div>
  );
}