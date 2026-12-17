import { useCallback, useMemo, useState } from "react";

import type { ChatMessage } from "@/services/models/chat-message";

import { ParkyContext } from "./parky-context";
import { askParky, INITIAL_MESSAGES, PARKY_NAME } from "./parky-chat";

export function ParkyProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isReplying, setIsReplying] = useState(false);

  const send = useCallback(async (text: string) => {
    const question = text.trim();
    if (!question) return;

    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", text: question },
    ]);
    setIsReplying(true);

    try {
      const reply = await askParky(question);
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", text: reply },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsReplying(false);
    }
  }, []);

  const value = useMemo(
    () => ({ name: PARKY_NAME, messages, isReplying, send }),
    [messages, isReplying, send],
  );

  return <ParkyContext.Provider value={value}>{children}</ParkyContext.Provider>;
}
