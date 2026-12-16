import ParkCard from "./ParkCard";

export default function Explore() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <ParkCard
        name="Yellowstone National Park"
        state="Wyoming"
        activities={["hiking", "camping", "fishing"]}
      />
    </div>
  );
}
