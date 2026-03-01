import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as api from '../api/fetchAIResponse';
import { useAIResponse } from '../hooks/useAIResponse';
import type { AIResponse } from '../schemas/aiResponse';

const mockResponse: AIResponse = {
  requestId: 'req_123',
  model: 'claude-sonnet-4',
  messages: [
    { id: 'msg_1', role: 'user', content: 'Hello' },
    { id: 'msg_2', role: 'assistant', content: 'Hi there!', confidence: 0.95 },
  ],
  usage: { promptTokens: 10, completionTokens: 8 },
  createdAt: '2026-03-01T10:00:00Z',
};

beforeEach(() => {
  vi.spyOn(api, 'fetchAIResponse').mockResolvedValue(mockResponse);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useAIResponse', () => {
  it('starts in a loading state', async () => {
    const { result } = renderHook(() => useAIResponse());

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();

    // wait for all updates to settle before unmounting
    await waitFor(() => expect(result.current.loading).toBe(false));
  });

  it('populates data after successful fetch', async () => {
    const { result } = renderHook(() => useAIResponse());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toEqual(mockResponse);
    expect(result.current.error).toBeNull();
  });

  it('sets error state when fetch fails', async () => {
    vi.spyOn(api, 'fetchAIResponse').mockRejectedValueOnce(
      new Error('Network error'),
    );

    const { result } = renderHook(() => useAIResponse());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Network error');
    expect(result.current.data).toBeNull();
  });
});
