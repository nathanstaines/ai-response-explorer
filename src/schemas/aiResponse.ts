import { z } from 'zod';

export const MessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string().min(1),
  confidence: z.number().min(0).max(1).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const AIResponseSchema = z.object({
  requestId: z.string(),
  model: z.string(),
  messages: z.array(MessageSchema).min(1),
  usage: z.object({
    promptTokens: z.number(),
    completionTokens: z.number(),
  }),
  createdAt: z.string().datetime(),
});

// Infer types from schemas -- single source of truth
export type AIResponse = z.infer<typeof AIResponseSchema>;
export type Message = z.infer<typeof MessageSchema>;
