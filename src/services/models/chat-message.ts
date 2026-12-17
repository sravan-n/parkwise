export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}
