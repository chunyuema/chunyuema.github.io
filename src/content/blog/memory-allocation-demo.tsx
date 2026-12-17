"use client";

import { useState } from "react";

const steps = [
  {
    label: "Before the loops",
    ordinary: "No allocation yet",
    placement: "Buffer created",
    detail:
      "The placement loop starts with an aligned byte buffer that has room for one Data object.",
  },
  {
    label: "Iteration 1 · construct",
    ordinary: "Data* obj = new Data{};",
    placement: "Data* obj = new (buffer) Data{};",
    detail:
      "Both obj pointers refer to a live Data object. The ordinary new-expression requests storage first. Placement new uses the buffer that already exists.",
  },
  {
    label: "Iteration 1 · destroy",
    ordinary: "delete obj;",
    placement: "obj->~Data();",
    detail:
      "Both Data lifetimes have ended. delete releases its allocation. The buffer remains in scope with no live Data object in it.",
  },
  {
    label: "Iteration 2 · construct",
    ordinary: "Data* obj = new Data{};",
    placement: "Data* obj = new (buffer) Data{};",
    detail:
      "Both loops create a fresh Data. The buffer is the same as before. The allocator may return the same address again, or a different one.",
  },
];

export default function MemoryAllocationDemo() {
  const [step, setStep] = useState(0);
  const current = steps[step];
  const live = step === 1 || step === 3;

  return (
    <figure className="space-y-4 rounded-xl border border-white/15 bg-white/5 p-4 sm:p-5">
      <figcaption className="font-semibold text-white">
        Follow the objects in memory
      </figcaption>
      <p className="text-sm">
        The boxes represent storage. The coloured fields represent a live Data
        object inside that storage.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="rounded border border-white/30 px-3 py-1.5 text-sm disabled:opacity-40"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
          disabled={step === steps.length - 1}
          className="rounded border border-white/30 px-3 py-1.5 text-sm disabled:opacity-40"
        >
          Next
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="rounded border border-white/30 px-3 py-1.5 text-sm"
        >
          Reset
        </button>
      </div>
      <div aria-live="polite" className="space-y-3">
        <p className="font-medium text-white">{current.label}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {(["ordinary", "placement"] as const).map((kind) => {
            const placement = kind === "placement";
            const storageExists = placement || live;
            return (
              <div
                key={kind}
                className="space-y-3 rounded-lg border border-white/20 p-3"
              >
                <p className="font-semibold text-white">
                  {placement ? "Placement new" : "new / delete"}
                </p>
                <code className="block min-h-12 break-words text-sm text-sky-200">
                  {current[kind]}
                </code>
                <p className="text-sm">
                  {live
                    ? "obj ──────────▶ start of Data"
                    : "No live Data for obj to point to"}
                </p>
                <div
                  className={`min-h-32 rounded-lg border-2 p-3 ${storageExists ? "border-emerald-400/70 bg-emerald-400/5" : "border-dashed border-white/25"}`}
                >
                  <p className="mb-3 text-xs uppercase tracking-wide">
                    {placement
                      ? "Automatic byte buffer · same storage"
                      : storageExists
                        ? "Storage obtained by new"
                        : "No allocation held"}
                  </p>
                  {live ? (
                    <div>
                      <p className="mb-1 text-sm font-semibold">Live Data</p>
                      <div className="grid grid-cols-3 gap-1 text-center font-mono text-sm">
                        <span className="rounded bg-sky-500/30 p-2">c</span>
                        <span className="rounded bg-sky-500/30 p-2">i</span>
                        <span className="rounded bg-sky-500/30 p-2">d</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-white/70">
                      {storageExists
                        ? "Storage available · no live Data"
                        : "No live Data"}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-sm">{current.detail}</p>
        <p className="text-xs text-white/70">
          Fields are schematic. Their widths and any padding depend on the
          implementation.
        </p>
      </div>
    </figure>
  );
}
