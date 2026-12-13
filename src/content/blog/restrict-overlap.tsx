import Link from "next/link";
import CodeBlock from "../../components/ui/CodeBlock";
import type { BlogPost } from "../../types/blog";
import RestrictOverlapDemo from "./restrict-overlap-demo";

export const metadata = {
  slug: "restrict-overlap",
  title: "What Happens When C’s restrict Pointers Overlap?",
  summary:
    "Step through a four-element C loop to see how one write changes the next read, and what Apple Clang generates when given restrict.",
  date: "2026-12-10",
  bucket: "programming-language-investigations",
  pillarTag: "HPC",
} satisfies BlogPost;

export default function RestrictOverlap() {
  return (
    <>
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">One write changes the next read</h2>
        <p>
          The two kernels in <code>restrict_overlap.c</code> run the same four-iteration
          loop. One takes ordinary pointers and the other adds <code>restrict</code>{" "}
          to both parameters. Each call starts with a fresh copy of the same array.
        </p>
        <CodeBlock language="c">
          {`__attribute__((noinline))
static void donot_pass_restrict_when_overlap(const int *src, int *dst)
{
    for (int i = 0; i < 4; ++i)
        dst[i] = src[i] + 1;
}

__attribute__((noinline))
static void pass_restrict_when_overlap(const int *restrict src,
                                       int *restrict dst)
{
    for (int i = 0; i < 4; ++i)
        dst[i] = src[i] + 1;
}`}
        </CodeBlock>
        <p>
          Both calls use the same one-element offset between source and
          destination. Here are the calls from <code>main</code>, with the
          printing omitted.
        </p>
        <CodeBlock language="c">
          {`{
    int a[] = {0, 10, 20, 30, 40};
    donot_pass_restrict_when_overlap(&a[0], &a[1]);
}
{
    int a[] = {0, 10, 20, 30, 40};
    // Intentional undefined behavior: dst[0] and src[1] share a[1].
    pass_restrict_when_overlap(&a[0], &a[1]);
}`}
        </CodeBlock>
        <p>
          In the ordinary-pointer call, iteration <code>i = 0</code> reads <code>a[0]</code> and writes
          1 to <code>a[1]</code>. At <code>i = 1</code>, <code>src[1]</code>{" "}
          reads that same slot, so it gets 1 and writes 2 to <code>a[2]</code>.
          This dependency carries through all four iterations. The source
          pointer’s <code>const int</code> type prevents writes through{" "}
          <code>src</code>. The write through <code>dst</code> can still change
          what the next read through <code>src</code> sees.
        </p>
        <RestrictOverlapDemo />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">What Apple Clang generated</h2>
        <p>
          With Apple Clang 17.0.0 on arm64 macOS and{" "}
          <code>-O3 -std=c11 -march=native -fno-fast-math</code>, the
          ordinary-pointer kernel issued four scalar load, add, and store
          sequences in order. The restricted kernel used the following
          instructions. <code>x0</code> holds <code>src</code> and{" "}
          <code>x1</code> holds <code>dst</code>.
        </p>
        <CodeBlock language="armasm">
          {`ldr      q0, [x0]       // Load all four original inputs
movi.4s  v1, #1         // Put 1 in each lane
add.4s   v0, v0, v1     // Add across four 32-bit lanes
str      q0, [x1]       // Store all four results`}
        </CodeBlock>
        <p>
          The ordinary-pointer call produced <code>[1, 2, 3, 4]</code>. The
          call to <code>pass_restrict_when_overlap(&amp;a[0], &amp;a[1])</code>{" "}
          has undefined behavior because the loop reads <code>a[1]</code>{" "}
          through the restricted <code>src</code> parameter and writes that
          same element through the restricted <code>dst</code> parameter.
          The observed <code>[1, 11, 21, 31]</code> follows from this build’s
          load-before-store sequence.
        </p>
        <p>
          Both Apple Clang kernels have a single path. The{" "}
          <Link className="text-zinc-100 underline underline-offset-4 hover:text-white" href="/blog/restrict-benchmark">
            Cirrus vector triad benchmark
          </Link>{" "}
          shows another approach GCC takes with ordinary pointers, generating
          both a vector path and a scalar fallback selected at runtime.
        </p>
        <p>
          <a
            className="text-zinc-100 underline underline-offset-4 hover:text-white"
            href="https://github.com/chunyuema/hpc-code-samples/blob/1207231ac736fffcb873bb175b8513c8760df5bc/restrict_benchmark/restrict_overlap.c"
          >
            Overlap example source on GitHub
          </a>
        </p>
      </section>
    </>
  );
}
