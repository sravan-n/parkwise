import ParkCard from "./ParkCard";
import Welcome from "@/features/explore/Welcome";
import { useStateContext } from "@/context/StateAndParksContext";

export default function ExploreLayout() {
  const { stateCode, parks } = useStateContext();
  const filteredParks = stateCode
    ? parks.filter((park) =>
        park.states
          .split(",")
          .map((stateCode) => stateCode.trim())
          .includes(stateCode),
      )
    : parks;

  return (
    <div className="flex min-w-0 w-full flex-col gap-4">
      <Welcome />

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredParks.map((park) => (
          <ParkCard
            key={park.id}
            parkCode={park.parkCode}
            name={park.name}
            state={park.states}
            designation={park.designation}
            image={{ url: park.images[0]?.url, alt: park.images[0]?.altText }}
            activities={park.activities}
          />
        ))}
      </div>
    </div>
  );
}
