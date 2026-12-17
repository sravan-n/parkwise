import { BotIcon, SendIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";

import { useParky } from "./parky-context";

export default function ParkyAI() {
  const { name, messages, isReplying, send } = useParky();
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, isReplying]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || isReplying) return;
    void send(draft);
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        className="flex max-h-72 flex-col gap-3 overflow-y-auto"
        aria-live="polite"
      >
        {messages.map((message) => {
          const isUser = message.role === "user";
          return (
            <Message key={message.id} align={isUser ? "end" : "start"}>
              {!isUser && (
                <MessageAvatar>
                  <Avatar>
                    <AvatarFallback>
                      <BotIcon />
                    </AvatarFallback>
                  </Avatar>
                </MessageAvatar>
              )}
              <MessageContent>
                {!isUser && <MessageHeader>{name}</MessageHeader>}
                <Bubble
                  variant={isUser ? "default" : "secondary"}
                  align={isUser ? "end" : "start"}
                >
                  <BubbleContent>{message.text}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
          );
        })}

        {isReplying && (
          <Message>
            <MessageAvatar>
              <Avatar>
                <AvatarFallback>
                  <BotIcon />
                </AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>{name}</MessageHeader>
              <Bubble variant="secondary">
                <BubbleContent>Typing...</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Ask ${name}...`}
          aria-label={`Message ${name}`}
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Send"
          disabled={!draft.trim() || isReplying}
        >
          <SendIcon />
        </Button>
      </form>
    </div>
  );
}
