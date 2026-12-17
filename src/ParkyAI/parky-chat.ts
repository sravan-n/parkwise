import type { ChatMessage } from "@/services/models/chat-message";

export const PARKY_NAME = "Parky";

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "greeting",
    role: "assistant",
    text: "Hello Explorer ! This is Parky. I will be coming soon !",
  },
];

/**
 * Integration point for the AI backend. Replace the body with a call to the
 * AI service when it is available.
 */
export async function askParky(question: string): Promise<string> {
  void question;
  return "I am still learning about the parks. Check back soon !";
}
