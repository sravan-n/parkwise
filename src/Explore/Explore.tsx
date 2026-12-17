import { getParks } from "@/services/parks";

import ExploreFilter from "./ExploreFilter";
import ParkCard from "./ParkCard";

const parks = getParks();

export default function Explore() {
  return (
    <div className="flex flex-col gap-4">
      <ExploreFilter />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {parks.map((park) => (
          <ParkCard
            key={park.id}
            id={park.id}
            name={park.name}
            state={park.state}
            designation={park.designation}
            closed={park.closed}
            imageUrl={park.imageUrl}
            activities={park.activities}
          />
        ))}
      </div>
    </div>
  );
}
