import { CircleHelp, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

import { ACTIVITY_ICONS } from "@/services/constants/activity-icons";

export class ActivitiesService {
  getActivityIcon(name: string): LucideIcon | IconType {
    return ACTIVITY_ICONS[name] ?? CircleHelp;
  }
}

export default new ActivitiesService();
