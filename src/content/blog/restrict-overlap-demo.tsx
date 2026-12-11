"use client";

import { useId, useState } from "react";

const initialSource = [0, 10, 20, 30];
const initialDestination = [10, 20, 30, 40];
const vectorResults = initialSource.map((value) => value + 1);
const sharedSlots = [0, 1, 2, 3, 4];

export default function RestrictOverlapDemo() {
  const layoutGroup = useId();
  const [overlap, setOverlap] = useState(true);
  const [completed, setCompleted] = useState(0);
  const length = initialSource.length;
  const scalar = [...initialDestination];
  for (let i = 0; i < completed; i++) {
    const input = overlap && i > 0 ? scalar[i - 1] : initialSource[i];
    scalar[i] = input + 1;
  }
  const vector = initialDestination.map((value, i) =>
    i < completed ? vectorResults[i] : value,
  );
  const last = completed - 1;
  const done = completed === length;

  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
      <div className="flex flex-wrap items-end gap-3">
        <fieldset>
          <legend className="mb-1 text-sm font-medium text-zinc-100">Pointer layout</legend>
          <div className="inline-flex gap-1 rounded-lg border border-zinc-700 bg-zinc-950 p-1">
            {[
              { label: "Overlapping", overlaps: true },
              { label: "Separate arrays", overlaps: false },
            ].map(({ label, overlaps }) => (
              <label key={label} className="cursor-pointer">
                <input
                  type="radio"
                  name={layoutGroup}
                  className="peer sr-only"
                  checked={overlap === overlaps}
                  onChange={() => {
                    setOverlap(overlaps);
                    setCompleted(0);
                  }}
                />
                <span className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-300 hover:text-white peer-checked:bg-sky-400/20 peer-checked:text-sky-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-300">
                  {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          className="rounded-md bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-900 disabled:opacity-50"
          disabled={done}
          onClick={() => setCompleted(completed + 1)}
        >
          Next element
        </button>
        <button
          type="button"
          className="rounded-md border border-zinc-600 px-3 py-2 text-sm text-zinc-100"
          onClick={() => setCompleted(0)}
        >
          Reset
        </button>
      </div>
      <p className="text-sm">
        {overlap ? (
          <>One array <code>[0, 10, 20, 30, 40]</code> with <code>dst = src + 1</code>.</>
        ) : (
          <>Two arrays with initial values <code>src = [0, 10, 20, 30]</code> and <code>dst = [10, 20, 30, 40]</code>.</>
        )}
      </p>
      {overlap && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[21rem] text-center text-xs sm:text-sm">
            <caption className="mb-2 text-left font-semibold text-zinc-100">
              Shared array during scalar execution
            </caption>
            <thead>
              <tr>
                <th scope="col" className="px-1 py-2 text-left">Memory slot</th>
                {sharedSlots.map((slot) => (
                  <th key={slot} scope="col" className="px-1 py-2 font-normal">
                    <code>a[{slot}]</code>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/10 text-sky-200">
                <th scope="row" className="px-1 py-2 text-left font-normal">Read as</th>
                {sharedSlots.map((slot) => (
                  <td key={slot} className="px-1 py-2">
                    {slot < length ? <code>src[{slot}]</code> : "—"}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-white/10 text-amber-200">
                <th scope="row" className="px-1 py-2 text-left font-normal">Written as</th>
                {sharedSlots.map((slot) => (
                  <td key={slot} className="px-1 py-2">
                    {slot > 0 ? <code>dst[{slot - 1}]</code> : "—"}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-white/10">
                <th scope="row" className="px-1 py-2 text-left font-normal">Current value</th>
                {[initialSource[0], ...scalar].map((value, slot) => (
                  <td key={slot} className={slot === completed && completed > 0 ? "bg-amber-400/15 px-1 py-2 font-bold text-amber-100" : "px-1 py-2"}>
                    {value}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
          <p className="mt-2 text-sm">
            Each column is one memory location. For example, <code>dst[0]</code> and{" "}
            <code>src[1]</code> both refer to <code>a[1]</code>.
          </p>
        </div>
      )}
      <p className="text-sm">
        Both models compute <code>dst[i] = src[i] + 1</code>. The four-lane
        model loads <code>[0, 10, 20, 30]</code> before any writes. Its results
        are revealed one lane at a time so you can compare them.
      </p>
      <div aria-live="polite" className="space-y-3">
        <p className="text-sm text-zinc-300">{completed} of {length} destination values written</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: overlap ? "Ordered scalar loop" : "Scalar model", values: scalar },
            { label: overlap ? "Vector load before stores" : "Vector model", values: vector },
          ].map(({ label, values }) => (
            <div key={label} className="space-y-2">
              <p className="text-sm font-semibold text-zinc-100">{label}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {values.map((value, i) => (
                  <code
                    key={i}
                    className={`rounded-md border py-1 text-center text-sm ${i === last ? "border-amber-400 bg-amber-400/15 text-amber-100" : "border-zinc-700 bg-zinc-900"}`}
                  >
                    {value}
                  </code>
                ))}
              </div>
            </div>
          ))}
        </div>
        {completed > 0 && (
          <p className="text-sm">
            At index {last}, scalar reads <code>{scalar[last] - 1}</code> and
            the vector lane uses its saved value <code>{initialSource[last]}</code>.
            {done && (overlap
              ? " The ordinary-pointer loop produces [1, 2, 3, 4]. The vector model shows the [1, 11, 21, 31] observed in this build when the overlapping call violates restrict."
              : " With separate arrays, [1, 11, 21, 31] is correct. Writing to dst leaves every src value unchanged, so both versions agree.")}
          </p>
        )}
      </div>
    </div>
  );
}
