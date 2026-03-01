import { describe, expect, it } from 'vitest';
import { AIResponseSchema, MessageSchema } from '../schemas/aiResponse';

describe('MessageSchema', () => {
  it('accepts a valid user message', () => {
    const result = MessageSchema.safeParse({
      id: 'msg_1',
      role: 'user',
      content: 'Hello',
    });

    expect(result.success).toBe(true);
  });

  it('accepts an assistant message with optional fields', () => {
    const result = MessageSchema.safeParse({
      id: 'msg_2',
      role: 'assistant',
      content: 'Hi there!',
      confidence: 0.95,
      metadata: { source: 'gpt' },
    });

    expect(result.success).toBe(true);
  });

  it('rejects an invalid role', () => {
    const result = MessageSchema.safeParse({
      id: 'msg_1',
      role: 'system',
      content: 'Hello',
    });

    expect(result.success).toBe(false);
  });

  it('rejects an empty content string', () => {
    const result = MessageSchema.safeParse({
      id: 'msg_1',
      role: 'user',
      content: '',
    });

    expect(result.success).toBe(false);
  });

  it('rejects a confidence value outside 0-1', () => {
    const result = MessageSchema.safeParse({
      id: 'msg_1',
      role: 'user',
      content: 'Hello',
      confidence: 1.5,
    });

    expect(result.success).toBe(false);
  });
});

describe('AIResponseSchema', () => {
  it('accepts a valid response', () => {
    const result = AIResponseSchema.safeParse({
      requestId: 'req_1',
      model: 'claude-sonnet-4',
      messages: [{ id: 'msg_1', role: 'user', content: 'Hi' }],
      usage: { promptTokens: 5, completionTokens: 3 },
      createdAt: '2026-03-01T10:00:00Z',
    });

    expect(result.success).toBe(true);
  });

  it('rejects a response with missing required fields', () => {
    const result = AIResponseSchema.safeParse({
      requestId: 'req_1',
    });

    expect(result.success).toBe(false);
  });

  it('rejects a response with an invalid createdAt format', () => {
    const result = AIResponseSchema.safeParse({
      requestId: 'req_1',
      model: 'claude-sonnet-4',
      messages: [{ id: 'msg_1', role: 'user', content: 'Hi' }],
      usage: { promptTokens: 5, completionTokens: 3 },
      createdAt: 'not-a-date',
    });

    expect(result.success).toBe(false);
  });

  it('rejects a response with an empty messages array', () => {
    const result = AIResponseSchema.safeParse({
      requestId: 'req_1',
      model: 'claude-sonnet-4',
      messages: [],
      usage: { promptTokens: 5, completionTokens: 3 },
      createdAt: '2026-03-01T10:00:00Z',
    });

    expect(result.success).toBe(false);
  });
});
