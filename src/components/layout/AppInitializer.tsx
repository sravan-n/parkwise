import { CircleAlertIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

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

type Status = "loading" | "ready" | "error";

export default function AppInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const [status, setStatus] = useState<Status>("loading");

  const run = useCallback(() => {
    InitializerService.initialize()
      .then(() => setStatus("ready"))
      .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    run();
  }, [run]);

  if (status === "ready") return children;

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
