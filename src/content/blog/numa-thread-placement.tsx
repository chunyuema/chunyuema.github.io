import type { BlogPost } from "../../types/blog";

export const metadata = {
  slug: "numa-thread-placement",
  title: "NUMA Thread Placement in a CFD Solver",
  summary: "An eight-thread experiment comparing CPU placements on a 1024 × 1024 grid.",
  date: "2026-03-08",
  bucket: "high-performance-computing",
  pillarTag: "HPC",
} satisfies BlogPost;

const timings = [
  ["Default (no options)", "2.80284", "11.1471"],
  ["Block distribution (block:block)", "2.81383", "8.80875"],
  ["First eight cores", "2.82253", "11.8942"],
  ["Every fourth core", "2.6262", "7.93844"],
  ["Every eighth core", "2.61824", "7.88734"],
  ["Across all NUMA regions", "2.72401", "8.69687"],
];

export default function NumaThreadPlacement() {
  return (
    <>
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">Experiment</h2>
        <p>
          I compared six ways to place eight threads for a computational fluid
          dynamics (CFD) solver on a system with non-uniform memory access
          (NUMA). Each run used a 1024 × 1024 grid and 20,000 iterations. I
          tested both the irrotational flow case and the case with a Reynolds
          number of 1.8.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">Elapsed time</h2>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Total elapsed seconds for 20,000 iterations</caption>
            <thead className="bg-white/5 text-zinc-100">
              <tr>
                <th scope="col" className="p-3">CPU placement</th>
                <th scope="col" className="p-3 text-right">Irrotational (s)</th>
                <th scope="col" className="p-3 text-right">Re = 1.8 (s)</th>
              </tr>
            </thead>
            <tbody>
              {timings.map(([placement, irrotational, reynolds]) => (
                <tr key={placement} className="border-t border-white/10">
                  <th scope="row" className="p-3 font-normal">{placement}</th>
                  <td className="p-3 text-right tabular-nums">{irrotational}</td>
                  <td className="p-3 text-right tabular-nums">{reynolds}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">What the measurements show</h2>
        <p>
          Placing threads on every eighth core gave the shortest recorded time
          in both cases. Compared with the default run, elapsed time fell from
          2.80 s to 2.62 s in the irrotational case (about 7%) and from 11.15 s
          to 7.89 s at Re = 1.8 (about 29%).
        </p>
        <p>
          On a NUMA system, thread placement can change which memory
          controllers handle accesses and how far those accesses travel. The
          timings show how placement affected this workload. Repeated runs and
          measurements of local and remote memory traffic would help explain
          the differences between placements.
        </p>
      </section>
    </>
  );
}
