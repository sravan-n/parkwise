import { getParks } from "@/services/parks";

import ExploreFilter from "./ExploreFilter";
import ParkCard from "./ParkCard";

export default function Explore() {
  const parks = getParks();

  return (
    <div className="flex min-w-0 w-full flex-col gap-4">
      <ExploreFilter />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {parks.map((park) => (
          <ParkCard
            key={park.id}
            id={park.id}
            name={park.name}
            state={park.state}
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
