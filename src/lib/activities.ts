import {
  BikeIcon,
  BinocularsIcon,
  CameraIcon,
  FishIcon,
  FootprintsIcon,
  TentIcon,
  type LucideIcon,
} from "lucide-react";

import type { ParkActivity } from "@/services/models/park";

export const ACTIVITY_ICONS: Record<
  ParkActivity,
  { label: string; Icon: LucideIcon }
> = {
  hiking: { label: "Hiking", Icon: FootprintsIcon },
  camping: { label: "Camping", Icon: TentIcon },
  fishing: { label: "Fishing", Icon: FishIcon },
  biking: { label: "Biking", Icon: BikeIcon },
  wildlife: { label: "Wildlife viewing", Icon: BinocularsIcon },
  photography: { label: "Photography", Icon: CameraIcon },
};
