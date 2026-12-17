import { BotIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PARKY_NAME } from "@/ParkyAI/parky-chat";
import ParkyAI from "@/ParkyAI/ParkyAI";
import { ParkyProvider } from "@/ParkyAI/ParkyProvider";

export default function ChatBot() {
  return (
    <ParkyProvider>
      <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
        <Popover>
          <PopoverTrigger
            render={
              <Button
                size="icon-lg"
                aria-label={`Chat with ${PARKY_NAME}`}
                className="rounded-full shadow-lg"
              />
            }
          >
            <BotIcon />
          </PopoverTrigger>
          <PopoverContent
            side="top"
            align="end"
            sideOffset={12}
            className="w-80 gap-4"
          >
            <PopoverTitle className="sr-only">
              Chat with {PARKY_NAME}
            </PopoverTitle>
            <ParkyAI />
          </PopoverContent>
        </Popover>
      </div>
    </ParkyProvider>
  );
}
