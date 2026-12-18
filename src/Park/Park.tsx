import { Outlet, useParams } from "react-router-dom";

import { parkService } from "@/services/ParkService";

export default function Park() {
  const { parkId = "" } = useParams();
  const park = parkService.getParks().find((park) => park.id === parkId);

  if (!park) {
    return <p className="text-muted-foreground">Park not found.</p>;
  }

  return <Outlet context={park} />;
}
