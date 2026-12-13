import CodeBlock from "../../components/ui/CodeBlock";
import type { BlogPost } from "../../types/blog";
import Link from "next/link";

export const metadata = {
  slug: "restrict-benchmark",
  title: "What Does C’s restrict Change in a Vector Triad?",
  summary:
    "A Cirrus benchmark of GCC’s runtime alias checks, from a large array to one million short calls.",
  date: "2026-12-10",
  bucket: "high-performance-computing",
  pillarTag: "HPC",
} satisfies BlogPost;

const timings = [
  ["16,777,216 floats", "1", "3.895 ms", "3.851 ms", "1.01×"],
  ["256 floats", "1,000,000", "5.291 ns", "4.890 ns", "1.08×"],
];

export default function RestrictBenchmark() {
  return (
    <>
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">The experiment</h2>
        <p>
          Does removing runtime alias checks measurably speed up a vector triad?
          I compared two kernels using separate arrays, so both could take GCC’s
          vectorized path. The{" "}
          <Link className="text-zinc-100 underline underline-offset-4 hover:text-white" href="/blog/restrict-overlap">
            overlapping-memory example
          </Link>{" "}
          shows why the compiler has to account for aliasing in the first place.
        </p>
        <p>
          I compiled the same loop with ordinary pointers and with <code>restrict</code>.
          Both versions read the same two arrays and write to separate, 64-byte-aligned
          outputs. The restricted version gives GCC enough information to assume that a
          store to <code>out</code> cannot change a later input load.
        </p>
        <CodeBlock language="c">
          {"out[i] = 1.25f * x[i] - 0.75f * y[i];"}
        </CodeBlock>
        <p>
          I ran each comparison on one Cirrus CPU core with GCC 14.2.1 and
          {" "}<code>-O3 -std=c11 -march=native -fno-fast-math</code>. For each variant,
          I discarded two warmup trials and took the fastest of 12 measured trials.
          The small-array test amortizes clock overhead by timing a million calls
          together and dividing the elapsed time by the call count.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">Measured time per call</h2>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Best measured time per call on Cirrus</caption>
            <thead className="bg-white/5 text-zinc-100">
              <tr>
                {["Array size", "Calls per trial", "Ordinary pointers", "With restrict", "Speedup"].map(
                  (label) => <th key={label} scope="col" className="p-3">{label}</th>,
                )}
              </tr>
            </thead>
            <tbody>
              {timings.map(([size, ...values]) => (
                <tr key={size} className="border-t border-white/10">
                  <th scope="row" className="whitespace-nowrap p-3 font-normal">{size}</th>
                  {values.map((value, index) => (
                    <td key={index} className="whitespace-nowrap p-3 tabular-nums">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Both comparisons reported a maximum output difference of zero.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">What GCC checks at runtime</h2>
        <p>
          The ordinary-pointer kernel checks <code>out</code> against each input before
          entering the vectorized path. This excerpt shows the first check. At entry
          to the small kernel, <code>rdi</code> holds <code>out</code> and <code>rdx</code> holds <code>y</code>.
        </p>
        <CodeBlock language="x86asm">
          {`lea  rcx, [rdx+0x4]
mov  rax, rdi
sub  rax, rcx
cmp  rax, 0x38
jbe  40172d       ; scalar fallback`}
        </CodeBlock>
        <p>
          The unsigned comparison catches cases where <code>out</code> starts one to
          fifteen floats after <code>y</code>. For example, if <code>out = y + 1</code>,
          iteration zero overwrites <code>y[1]</code> and iteration one must read the
          new value. A 16-float vector load would read the old value before the store.
          The separate allocations in this benchmark pass both checks. The restricted
          function enters its vectorized code directly.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">Why the gap depends on call size</h2>
        <p>
          In the large build, both vector loops execute the same instruction
          sequence for 1,048,576 iterations. The ordinary-pointer version pays for
          its two checks once across that entire call. In the small build, each
          call processes 16 fully unrolled vector chunks, so the checks occur more
          often relative to the amount of work.
        </p>
        <p>
          GCC also reorders vector instructions in the small restricted kernel.
          For example, it starts the next chunk’s multiply on <code>y</code> before
          storing the current chunk. The 0.401 ns per-call gap compares the two
          complete kernels, so these measurements leave the separate contributions
          of the alias checks and instruction scheduling unresolved.
        </p>
        <p>
          <a
            className="text-zinc-100 underline underline-offset-4 hover:text-white"
            href="https://github.com/chunyuema/hpc-code-samples/tree/9dcfa609fe7a340a49041f0e0b6da5508ec4686e/restrict_benchmark"
          >
            Benchmark source and notes on GitHub
          </a>
        </p>
      </section>
    </>
  );
}
