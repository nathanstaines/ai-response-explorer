import { useEffect, useState } from 'react';
import { fetchAIResponse } from '../api/fetchAIResponse';
import type { AIResponse } from '../schemas/aiResponse';

interface State {
  data: AIResponse | null;
  loading: boolean;
  error: string | null;
}

export const useAIResponse = () => {
  const [state, setState] = useState<State>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const data = await fetchAIResponse();

        if (!cancelled) setState({ data, loading: false, error: null });
      } catch (err) {
        if (!cancelled)
          setState({
            data: null,
            loading: false,
            error: err instanceof Error ? err.message : 'Unknown error',
          });
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
};
