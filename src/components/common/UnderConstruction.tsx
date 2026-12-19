import { ConstructionIcon } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function UnderConstruction() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ConstructionIcon />
        </EmptyMedia>
        <EmptyTitle>Under Construction</EmptyTitle>
        <EmptyDescription>
          This section is not available yet. Check back soon.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
