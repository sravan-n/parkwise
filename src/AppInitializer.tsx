import { CircleAlertIcon } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";
import { InitializerService } from "@/services/InitializerService";
import locationService from "@/services/LocationService";
import { StateAndParksContext } from "@/context/StateAndParksContext";
import { parkService } from "@/services/ParkService";
import type { Park as ParkModel } from "@/services/models/park";

type Status = "loading" | "ready" | "error";

export default function AppInitializer({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [locationResolved, setLocationResolved] = useState(false);
  const [stateCode, setStateCode] = useState("");
  const [parks, setParks] = useState<ParkModel[]>([]);

  const run = useCallback(() => {
    InitializerService.initialize(stateCode)
      .then(() => {
        setParks([...parkService.getParks()]);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [stateCode]);

  useEffect(() => {
    locationService
      .getCoordinates()
      .then((coords) =>
        locationService.callReverseGeocodeApi(
          coords.latitude,
          coords.longitude,
        ),
      )
      .then(() => setStateCode(locationService.getStateCodeFromGeocode() ?? ""))
      .catch(() => setStateCode(""))
      .finally(() => setLocationResolved(true));
  }, []);

  useEffect(() => {
    if (locationResolved) {
      run();
    }
  }, [locationResolved, run]);

  if (status === "ready") {
    return (
      <StateAndParksContext.Provider
        value={{ stateCode, setStateCode, parks, setParks }}
      >
        {children}
      </StateAndParksContext.Provider>
    );
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-4">
      {status === "loading" ? (
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Spinner className="size-8" />
          <p className="text-sm">Loading parks...</p>
        </div>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CircleAlertIcon />
            </EmptyMedia>
            <EmptyTitle>Couldn't load parks</EmptyTitle>
            <EmptyDescription>
              Check your connection and API key, then try again.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              onClick={() => {
                setStatus("loading");
                run();
              }}
            >
              Try again
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}
