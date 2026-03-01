import { useAIResponse } from './hooks/useAIResponse';
import type { Message } from './schemas/aiResponse';

const MessageCard = ({ message }: { message: Message }) => (
  <div
    className={`p-4 my-2 rounded-lg border ${
      message.role === 'assistant'
        ? 'bg-blue-50 border-blue-100'
        : 'bg-white border-gray-100'
    }`}
  >
    <strong className="text-sm font-semibold uppercase tracking-wide text-gray-500">
      {message.role}
    </strong>
    <p className="mt-1 text-gray-800">{message.content}</p>
    {message.confidence !== undefined && (
      <small className="mt-2 block text-xs text-gray-400">
        Confidence: {(message.confidence * 100).toFixed(0)}%
      </small>
    )}
  </div>
);

export default function App() {
  const { data, loading, error } = useAIResponse();

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-400">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        Error: {error}
      </div>
    );

  if (!data) return null;

  return (
    <div className="max-w-xl mx-auto mt-10 px-4 font-sans">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        AI Response Explorer
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Model: {data.model} &middot; Request: {data.requestId}
      </p>
      <div>
        {data.messages.map((msg) => (
          <MessageCard key={msg.id} message={msg} />
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-400">
        Tokens: {data.usage.promptTokens} prompt / {data.usage.completionTokens}{' '}
        completion
      </p>
    </div>
  );
}
