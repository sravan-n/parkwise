import { parkService } from "@/services/ParkService";

import ParkCard from "./ParkCard";
import Welcome from "./Welcome";
import { Park } from "@/services/models/park";

export default function Explore() {
  const parks = parkService.getParks();

  return (
    <div className="flex min-w-0 w-full flex-col gap-4">
      <Welcome />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {parks.map((park: Park) => (
          <ParkCard
            key={park.id}
            id={park.id}
            name={park.name}
            state={park.states}
            designation={park.designation}
            closed={park.closed}
            imageUrl={park.imageUrl}
            imageAlt={park.imageAlt}
            activities={park.activities}
          />
        ))}
      </div>
    </div>
  );
}
