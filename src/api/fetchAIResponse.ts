import { AIResponseSchema, type AIResponse } from '../schemas/aiResponse';

const mockRawResponse = {
  requestId: 'req_123',
  model: 'claude-sonnet-4',
  messages: [
    { id: 'msg_1', role: 'user', content: 'Hello' },
    { id: 'msg_2', role: 'assistant', content: 'Hi there!', confidence: 0.95 },
  ],
  usage: { promptTokens: 10, completionTokens: 8 },
  createdAt: '2026-03-01T10:00:00Z',
};

export const fetchAIResponse = async (): Promise<AIResponse> => {
  // Simulate network delay
  await new Promise((res) => setTimeout(res, 800));

  // Validate -- this is where unpredictable data gets caught
  const result = AIResponseSchema.safeParse(mockRawResponse);

  if (!result.success) {
    throw new Error(`Invalid AI response: ${result.error.message}`);
  }

  return result.data;
};
