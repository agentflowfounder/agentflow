// Stand-in for the "cloudflare:workers" module in unit tests: no bindings, so the data layer
// falls back to src/data/mock.ts.
export const env: Record<string, unknown> = {};
