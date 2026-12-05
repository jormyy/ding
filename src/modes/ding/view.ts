import { registerMode } from "../registry";
import { dingPhases } from "./phases";

registerMode({
  id: "ding",
  phases: dingPhases.map((p) => ({
    phase: p.id,
    label: p.label,
    step: p.stepLabel ?? p.label,
    short: p.short,
    history: p.history,
  })),
});
