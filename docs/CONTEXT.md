# Coinpouch BFF Context

## Mission
`coinpouch-bff` is the backend-for-frontend (BFF) for the Coinpouch UI. Its job is to expose a UI-focused API that:
- Fetches data from `senntisten-engine` via HTTP APIs.
- Applies any UI-specific orchestration/transformation.
- Optionally proxies responses when no transformation is needed.
- Returns stable, frontend-friendly contracts.

This service exists to keep frontend code simple, reduce coupling to upstream API shape changes, and centralize integration concerns.

## Architecture Role
- Frontend never calls `senntisten-engine` directly for core product data.
- Frontend calls BFF endpoints designed for page features and UX needs.
- BFF handles fan-out/fan-in and response shaping.
- BFF enforces cross-cutting concerns: auth context propagation, validation, timeout/retry policy, and error normalization.

## High-Level Request Flow
1. Client calls a Coinpouch BFF endpoint.
2. Route/controller validates request shape.
3. Service layer calls one or more `senntisten-engine` client methods.
4. BFF maps upstream DTOs to frontend-facing response models.
5. BFF returns normalized response and status.

## Initial Directory Structure

```
.
├── docs/
│   ├── adr/
│   ├── api/
│   └── architecture/
├── src/
│   ├── app/
│   ├── clients/
│   │   └── senntisten-engine/
│   │       ├── dto/
│   │       ├── http/
│   │       └── mappers/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   │   ├── health/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   └── types/
│   │   ├── wallet/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   └── types/
│   │   ├── portfolio/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   └── types/
│   │   ├── transactions/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   └── types/
│   │   └── prices/
│   │       ├── controller/
│   │       ├── service/
│   │       └── types/
│   └── shared/
│       ├── errors/
│       ├── http/
│       ├── logger/
│       ├── types/
│       ├── utils/
│       └── validation/
└── test/
    ├── contract/
    ├── integration/
    └── unit/
```

## Layer Boundaries
- `modules/*/controller`: HTTP request/response concerns only (no business logic).
- `modules/*/service`: feature logic, orchestration, mapping decisions.
- `clients/senntisten-engine`: all upstream HTTP calls and upstream DTO typing.
- `shared/*`: reusable primitives and cross-module utilities.
- `config`: environment parsing and runtime configuration.

## API Design Principles
- Prefer frontend-task-oriented endpoints over 1:1 upstream mirroring.
- Keep response models stable and explicit (do not leak upstream shapes).
- Return predictable error envelopes for UI handling.
- Include request IDs/correlation IDs where available.

## Error and Resilience Strategy
- Apply request timeout defaults for all upstream calls.
- Normalize upstream failures into BFF domain errors.
- Use retries only where safe (idempotent reads).
- Surface meaningful, non-sensitive errors to the client.

## Security and Compliance Baseline
- Do not expose internal upstream details in responses.
- Validate and sanitize all inbound parameters.
- Ensure auth/user context propagation strategy is explicit before protected endpoints are added.
- Keep secrets only in environment variables and deployment configuration.

## Observability Baseline
- Structured logs with request and correlation identifiers.
- Metric hooks for latency, upstream errors, and endpoint traffic.
- Health endpoint under `modules/health` for basic readiness/liveness.

## Testing Strategy (Initial)
- `test/unit`: pure logic and mapper tests.
- `test/integration`: route + service behavior with mocked upstream clients.
- `test/contract`: API contract tests for BFF endpoints.

## Open Decisions to Lock Early
- HTTP framework (`express`, `fastify`, or `hono`).
- Validation library (`zod`, `joi`, etc.).
- HTTP client standard (`undici`, `axios`, native `fetch`).
- Error envelope format and pagination/filter conventions.
- Auth model between UI -> BFF -> senntisten-engine.
