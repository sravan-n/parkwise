import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

export default function Welcome() {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <CardTitle className="text-xl font-semibold">
          Find your next adventure
        </CardTitle>
        <CardDescription>
          Discover incredible national parks, plan your trip, and make
          unforgettable memories.
        </CardDescription>
      </CardContent>
    </Card>
  );
}
