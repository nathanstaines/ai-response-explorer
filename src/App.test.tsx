import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import * as api from './api/fetchAIResponse';
import type { AIResponse } from './schemas/aiResponse';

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

describe('App', () => {
  it('shows a loading state initially', () => {
    render(<App />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('renders messages after loading', async () => {
    vi.spyOn(api, 'fetchAIResponse').mockResolvedValueOnce(mockResponse);

    render(<App />);

    await waitFor(() => expect(screen.getByText('Hello')).toBeInTheDocument());

    expect(screen.getByText('Hi there!')).toBeInTheDocument();
  });

  it('shows confidence score for assistant messages', async () => {
    vi.spyOn(api, 'fetchAIResponse').mockResolvedValueOnce(mockResponse);

    render(<App />);

    await waitFor(() =>
      expect(screen.getByText(/confidence: 95%/i)).toBeInTheDocument(),
    );
  });

  it('shows an error message when fetch fails', async () => {
    vi.spyOn(api, 'fetchAIResponse').mockRejectedValueOnce(
      new Error('Something went wrong'),
    );

    render(<App />);

    await waitFor(() =>
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument(),
    );
  });
});
