import { Outlet, useParams } from "react-router-dom";

import { getPark } from "@/services/parks";

export default function Park() {
  const { parkId = "" } = useParams();
  const park = getPark(parkId);

  if (!park) {
    return <p className="text-muted-foreground">Park not found.</p>;
  }

  return <Outlet context={park} />;
}
