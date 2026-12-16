import "@testing-library/jest-dom/vitest"

// Node's undici `Request` rejects jsdom's `AbortSignal`, so RTK Query fails
// before a request is sent. Drop the incompatible signal in tests and stub
// `fetch` so tests stay deterministic and do not hit the network.
const NativeRequest = globalThis.Request

class TestRequest extends NativeRequest {
  constructor(input: RequestInfo | URL, init?: RequestInit) {
    const rest: RequestInit = { ...init }
    delete rest.signal
    super(input, rest)
  }
}

const quotesResponse = { quotes: [], total: 0, skip: 0, limit: 0 }

vi.stubGlobal("Request", TestRequest)
vi.stubGlobal(
  "fetch",
  vi.fn(() =>
    Promise.resolve(
      new Response(JSON.stringify(quotesResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    ),
  ),
)
