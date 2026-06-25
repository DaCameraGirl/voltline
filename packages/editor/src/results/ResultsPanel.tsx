/**
 * ResultsPanel — plots the signals from the most recent simulation run.
 *
 * Receives a SimResult (or null before any run). Waveform rendering will plot
 * each signal's x/y arrays; until the engine returns real data this panel
 * shows its empty state. It never fabricates sample data.
 */

import type { SimResult } from "@voltline/shared";

export interface ResultsPanelProps {
  result: SimResult | null;
}

export function ResultsPanel({ result }: ResultsPanelProps) {
  // TODO: render a plot (transient: y vs time; AC: magnitude/phase vs freq) from
  // result.signals. Consider a lightweight canvas plotter to keep the bundle small.
  return (
    <section className="vl-results" style={{ padding: 12, overflow: "auto" }}>
      <h2 style={{ font: "600 12px system-ui", color: "#7c8ea3", textTransform: "uppercase", letterSpacing: 1 }}>
        Results
      </h2>
      {result === null ? (
        <p style={{ color: "#46566a", font: "13px system-ui" }}>Run a simulation to see waveforms.</p>
      ) : (
        <p style={{ color: "#9fb3c8", font: "13px system-ui" }}>
          {result.signals.length} signal(s) from {result.analysis} analysis — plotting TODO.
        </p>
      )}
    </section>
  );
}
