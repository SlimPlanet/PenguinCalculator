import { useEffect, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import "./style.scss";

export interface HttpClient {
  get(path: string): Promise<Response>;
  calculate(operation: string, left: string, right: string): Promise<Response>;
}

export interface AppConfig { readonly healthPath: string }
const operations = [["add", "+", "Add"], ["subtract", "−", "Subtract"], ["multiply", "×", "Multiply"], ["divide", "÷", "Divide"]] as const;

function Calculator({ client, config }: { client: HttpClient; config: AppConfig }) {
  const [health, setHealth] = useState("Connecting…");
  const [operation, setOperation] = useState("add");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    void client.get(config.healthPath).then(r => setHealth(r.ok ? "Backend ready" : "Backend unavailable"))
      .catch(() => setHealth("Backend unavailable"));
  }, [client, config]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true); setError(""); setAnswer("");
    try {
      const response = await client.calculate(operation, String(data.get("left")), String(data.get("right")));
      if ([404, 405, 501].includes(response.status)) {
        setError("This operation is not installed yet. Merge its feature PR and restart the calculator.");
        return;
      }
      const body = await response.json() as { result?: unknown; detail?: { code?: string } };
      if (response.ok && typeof body.result === "string") setAnswer(body.result);
      else if (body.detail?.code === "division_by_zero") setError("Cannot divide by zero.");
      else if (body.detail?.code === "invalid_decimal") setError("Enter decimal numbers using a dot, for example 1.20.");
      else setError("The server could not calculate this operation.");
    } catch { setError("Check that the calculator API is running."); }
    finally { setBusy(false); }
  }
  return <main className="calculator">
    <header><span>Penguin Factory / Lab 01</span><p role="status">{health}</p></header>
    <h1>Penguin Calculator</h1>
    <form onSubmit={submit} onChange={() => {setAnswer(""); setError("");}}>
      <fieldset disabled={busy}>
        <legend>Operation</legend>
        <div className="operations">{operations.map(([key, symbol, label]) =>
          <label key={key}><input type="radio" name="operation" value={key} checked={operation === key}
            onChange={() => setOperation(key)}/><span><b>{symbol}</b>{label}</span></label>)}</div>
        <div className="inputs">
          <label>First number<input name="left" inputMode="decimal" defaultValue="1.20" required /></label>
          <label>Second number<input name="right" inputMode="decimal" defaultValue="2.3" required /></label>
        </div>
        <button>{busy ? "Calculating…" : "Calculate"}</button>
      </fieldset>
    </form>
    <div className="result" aria-live="polite">Result<strong>{answer || "—"}</strong></div>
    {error && <p role="alert">{error}</p>}
    <footer>Decimal precision is handled by your API. <a href="https://slimplanet.github.io/PenguinFactory/">Open the workshop ↗</a></footer>
  </main>;
}

export function mount(container: HTMLElement, config: AppConfig, client: HttpClient): void {
  createRoot(container).render(<Calculator config={config} client={client} />);
}
const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
mount(root, {healthPath: "/api/health"}, {
  get: path => fetch(path),
  calculate: (operation, left, right) => fetch("/api/calculate", {
    method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({operation, left, right}),
  }),
});
