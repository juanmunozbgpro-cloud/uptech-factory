import type { Reporter, TestCase, TestResult } from "@playwright/test/reporter";

// Imprime al FINAL un resumen corto de los fallos (sin trazas ni código).
// El check solo muestra las últimas líneas de la salida: así el motivo del fallo siempre se ve.
export default class SummaryReporter implements Reporter {
  private failures: string[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    if (result.status === "passed" || result.status === "skipped" || result.retry < test.retries) return;
    const msg = (result.error?.message ?? "sin mensaje").replace(/\u001b\[[0-9;]*m/g, "");
    const lines = msg.split("\n").filter((l) => l.trim() && !/^\s*(Expected|Received|at )/.test(l)).slice(0, 12);
    this.failures.push(`✗ ${test.title}\n  ${lines.join("\n  ")}`);
  }

  onEnd() {
    if (this.failures.length) console.log(`\nResumen de fallos:\n${this.failures.join("\n")}`);
  }
}
