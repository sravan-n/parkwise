import { Outlet, useParams } from "react-router-dom";

import { Spinner } from "@/components/ui/spinner";

import { usePark } from "@/Park/usePark";

export default function ParkLayout() {
  const { parkCode = "" } = useParams();
  const { status, park } = usePark(parkCode);

  if (status === "loading") {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="size-8 text-muted-foreground" />
      </div>
    );
  }

  if (status === "error") {
    return <p className="text-muted-foreground">Couldn't load park.</p>;
  }

  if (!park) {
    return <p className="text-muted-foreground">Park not found.</p>;
  }

  return <Outlet context={park} />;
}
