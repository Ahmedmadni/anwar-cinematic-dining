import { z } from "zod";

export const ASSISTANT_MESSAGE_LIMIT = 2000;
export const ASSISTANT_HISTORY_LIMIT = 12;

export const assistantRequestSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(ASSISTANT_MESSAGE_LIMIT),
  })).min(1).max(ASSISTANT_HISTORY_LIMIT),
  lang: z.enum(["ar", "en"]).optional(),
}).refine((request) => request.messages.at(-1)?.role === "user", "A user message is required at the end of the conversation.");
