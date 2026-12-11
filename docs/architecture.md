# Calculator architecture

```mermaid
flowchart LR
  Browser --> Client[Injected TypeScript HTTP client]
  Client --> API[FastAPI transport]
  API --> UseCases[Calculator use cases]
  Configuration[Typed AppSettings] --> API
  UseCases --> Domain[Decimal arithmetic contracts]
```

The HTTP transport validates input and invokes a pure domain operation. Decimal operands and results must travel as strings so clients can preserve precision. Division by zero returns a typed error. Card specifications decide rounding and the supported operand range before implementation.

Keep transport, arithmetic, interaction, and history responsibilities separate. Store history only within the scope approved by the workshop card. Use accessible labels, visible keyboard focus, and a touch-friendly layout.

The protected starter tests and CI workflow establish ground rules. Each card adds tests for its approved examples. Factory QA runs acceptance checks selected outside the code agent's workspace.

Add workshop endpoints to the registered router in `src/penguin_calculator/operations.py`.
Place arithmetic in pure functions and call them from typed route handlers.
