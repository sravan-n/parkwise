import { useEffect, useState } from "react";
import { Navigate, useOutletContext, useParams } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";
import { alertsService } from "@/services/AlertsService";
import type { Park } from "@/services/models/park";
import type { Alert as AlertModel } from "@/services/models/alert";

export default function Alerts() {
  const park = useOutletContext<Park>();
  const { parkCode } = useParams<{ parkCode: string }>();
  const [alerts, setAlerts] = useState<AlertModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!parkCode) return;
    let ignore = false;
    alertsService
      .callAlertsApi(parkCode)
      .then(() => {
        if (!ignore) setAlerts(alertsService.getAlerts());
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [parkCode, attempt]);

  function retry() {
    setFailed(false);
    setLoading(true);
    setAttempt((count) => count + 1);
  }

  if (!parkCode) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="size-8 text-muted-foreground" />
      </div>
    );
  }

  if (failed) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Couldn't load alerts</EmptyTitle>
          <EmptyDescription>Something went wrong. Please try again.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={retry}>Retry</Button>
        </EmptyContent>
      </Empty>
    );
  }

  if (alerts.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle><span className="twxt-xl">No alerts</span></EmptyTitle>
          <EmptyDescription><span className="text-base">Hey Explorer ! There are no alerts for {park.name}.</span></EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <ul aria-label="Park alerts" className="flex flex-col gap-3">
      {alerts.map((alert) => (
        <li key={alert.id}>
          <Alert>
            <AlertTitle className="flex items-center gap-2 text-lg">
              {alert.title}
              {alert.category && <Badge variant={alert.category === "Park Closure" ? "destructive" : "secondary"}>{alert.category}</Badge>}
            </AlertTitle>
            <AlertDescription className="text-base">
              {alert.description}
              {alert.url && (
                <>
                  {" "}
                  <a href={alert.url} target="_blank" rel="noreferrer" className="underline">
                    More info
                  </a>
                </>
              )}
            </AlertDescription>
          </Alert>
        </li>
      ))}
    </ul>
  );
}
