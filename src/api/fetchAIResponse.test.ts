import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchAIResponse } from '../api/fetchAIResponse';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('fetchAIResponse', () => {
  it('returns validated data on success', async () => {
    const promise = fetchAIResponse();
    await vi.runAllTimersAsync();
    const data = await promise;

    expect(data.requestId).toBe('req_123');
    expect(data.messages).toHaveLength(2);
  });

  it('returns data with the correct message roles', async () => {
    const promise = fetchAIResponse();
    await vi.runAllTimersAsync();
    const data = await promise;

    expect(data.messages[0].role).toBe('user');
    expect(data.messages[1].role).toBe('assistant');
  });
});
