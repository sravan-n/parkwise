import { createContext, useContext } from "react";

import type { ChatMessage } from "@/services/models/chat-message";

export interface ParkyContextValue {
  name: string;
  messages: ChatMessage[];
  isReplying: boolean;
  send: (text: string) => Promise<void>;
}

export const ParkyContext = createContext<ParkyContextValue | undefined>(
  undefined,
);

export function useParky(): ParkyContextValue {
  const context = useContext(ParkyContext);
  if (!context) {
    throw new Error("useParky must be used within a ParkyProvider");
  }
  return context;
}
