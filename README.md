# AI Response Explorer

A React + TypeScript project demonstrating defensive programming patterns for integrating with unpredictable external APIs, specifically AI model responses.

Built to practise strict TypeScript configuration, runtime schema validation, and clean async data handling.

## Why This Project Exists

AI model APIs return dynamic, evolving data shapes. TypeScript types alone are erased at runtime and offer zero protection against a bad or unexpected API response. This project demonstrates how to handle that safely using:

- **Strict TypeScript** - catching type errors at compile time
- **Zod runtime validation** - catching bad data shapes at runtime
- **Defensive async patterns** - preventing race conditions and stale state

## Tech Stack

- React 18
- TypeScript (strict mode)
- Vite
- Zod
- Vitest + Testing Library

## Getting Started

```bash
npm install
npm run dev
```

To run tests:

```bash
npm run test
```

## Key Patterns

### 1. Strict TypeScript Config

`tsconfig.json` enables the full strict suite:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true
  }
}
```

This catches implicit `any`, unchecked array access, missing return paths, and more before the code ever runs.

### 2. Zod as the Single Source of Truth

Rather than defining a TypeScript `interface` and a separate validator, Zod schemas serve both roles. The type is inferred directly from the schema so they can never fall out of sync.

```typescript
export const AIResponseSchema = z.object({
  requestId: z.string(),
  model: z.string(),
  messages: z.array(MessageSchema),
  ...
});

// Type is derived from the schema, not written separately
export type AIResponse = z.infer<typeof AIResponseSchema>;
```

If the API starts returning a new shape, Zod catches it at the boundary before it reaches the UI.

### 3. safeParse Over parse

`safeParse` returns a result object rather than throwing. This makes error handling explicit and predictable:

```typescript
const result = AIResponseSchema.safeParse(rawData);

if (!result.success) {
  throw new Error(`Invalid AI response: ${result.error.message}`);
}

return result.data; // fully typed and validated
```

### 4. Cancellable Async Effects

The custom hook uses a `cancelled` flag to prevent setting state after a component unmounts or dependencies change, avoiding race conditions and React warnings:

```typescript
useEffect(() => {
  let cancelled = false;

  const load = async () => {
    const data = await fetchAIResponse();

    if (!cancelled) setState({ data, loading: false, error: null });
  };

  load();
  return () => {
    cancelled = true;
  };
}, []);
```

### 5. Schema-First Testing

Tests validate the schema itself, ensuring the contract with the API is enforced and regressions are caught early:

```typescript
it('rejects a response with missing required fields', () => {
  const result = AIResponseSchema.safeParse({
    requestId: 'req_1',
  });

  expect(result.success).toBe(false);
});
```
