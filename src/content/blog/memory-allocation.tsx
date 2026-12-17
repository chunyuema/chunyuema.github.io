import CodeBlock from "../../components/ui/CodeBlock";
import MemoryAllocationDemo from "./memory-allocation-demo";
import type { BlogPost } from "../../types/blog";

export const metadata = {
  slug: "memory-allocation",
  title: "Measuring C++ Allocation and Placement New",
  summary:
    "A small benchmark compares allocating a Data object on each iteration with constructing it in a reusable buffer.",
  date: "2026-12-16",
  bucket: "programming-language-investigations",
  pillarTag: "HPC",
} satisfies BlogPost;

export default function MemoryAllocation() {
  return (
    <>
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          Two ways to create an object
        </h2>
        <p>
          I wanted to see the time difference between allocating a small C++
          object on each iteration and constructing it repeatedly in storage
          obtained before the loop. The example uses this type.
        </p>
        <CodeBlock language="cpp">{`struct Data {
    char c;
    int i;
    double d;
};`}</CodeBlock>
        <p>
          An ordinary new-expression obtains storage and constructs the object.
          The delete-expression destroys the object and releases its storage.
        </p>
        <CodeBlock language="cpp">{`for (int i = 0; i < N; ++i) {
    Data* obj = new Data{};
    asm volatile("" : : "r"(obj) : "memory");
    delete obj;
}`}</CodeBlock>
        <p>
          The second loop provides its own storage. <code>sizeof(Data)</code>{" "}
          gives the buffer enough space, and <code>alignas(Data)</code> supplies
          the alignment required for a Data object. Placement new constructs an
          object in that buffer, and the explicit destructor call ends its
          lifetime before the next iteration reuses the storage.
        </p>
        <CodeBlock language="cpp">{`alignas(Data) std::byte buffer[sizeof(Data)];
for (int i = 0; i < N; ++i) {
    Data* obj = new (buffer) Data{};
    asm volatile("" : : "r"(obj) : "memory");
    obj->~Data();
}`}</CodeBlock>
      </section>

      <MemoryAllocationDemo />

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          Keeping the work visible
        </h2>
        <p>
          Both loops contain an empty Clang/GCC inline assembly statement. Its
          register input makes the object pointer visible to an opaque
          operation, and its memory clobber tells the compiler that memory may
          be accessed. This helps retain the allocation and initialization work
          at <code>-O3</code>. The empty template emits no assembly instruction.
          The statement is a compiler constraint, and its placement in both
          loops affects what this benchmark measures.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">One measured run</h2>
        <p>
          On arm64 macOS, using Apple Clang 21.0.0 with <code>-O3</code>, one
          run timed three million iterations of each loop using{" "}
          <code>std::chrono::steady_clock</code>.
        </p>
        <pre className="overflow-x-auto rounded-xl border border-white/10 p-4 text-sm">{`3000000 iterations
new/delete:    15.91 ns/iteration
placement new: 0.38 ns/iteration`}</pre>
        <p>
          These are averages from one run in fixed order. They include object
          initialization and loop overhead. Only one small object is live at a
          time, so the ordinary allocator can reuse freed storage. The placement
          loop reuses the same buffer and does not request storage from the
          allocator on each iteration. Results depend on the compiler,
          allocator, machine, and workload.
        </p>
        <p>
          To reproduce the experiment, run <code>./run memory-allocation</code>{" "}
          from the <code>lang-learn</code> repository root.{" "}
          <a
            className="underline underline-offset-4"
            href="https://github.com/chunyuema/lang-learn/tree/a692e164e56c8858176b63ec02b5e930a55c381c/memory/memory-allocation"
          >
            Benchmark source and instructions
          </a>
        </p>
      </section>
    </>
  );
}
