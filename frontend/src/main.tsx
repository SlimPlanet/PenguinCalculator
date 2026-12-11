import { createRoot } from "react-dom/client";
import "./style.scss";

export interface HttpClient {
  get(path: string): Promise<Response>;
}

export interface AppConfig {
  readonly healthPath: string;
}

export function mount(container: HTMLElement, config: AppConfig, client: HttpClient): void {
  const root = createRoot(container);
  root.render(<main className="calculator"><h1>Penguin Calculator</h1></main>);
  void client.get(config.healthPath).then((response) => {
    root.render(
      <main className="calculator">
        <h1>Penguin Calculator</h1>
        <p role="status">{response.ok ? "Backend ready" : "Backend unavailable"}</p>
      </main>,
    );
  }).catch(() => {
    root.render(<main className="calculator"><h1>Penguin Calculator</h1><p role="alert">Backend unavailable</p></main>);
  });
}

const container = document.getElementById("root");
if (!container) throw new Error("Missing application root");
mount(container, { healthPath: "/api/health" }, { get: (path) => fetch(path) });
