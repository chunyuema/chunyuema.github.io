import CodeBlock from "../../components/ui/CodeBlock";
import type { BlogPost } from "../../types/blog";

export const metadata = {
  slug: "thread-handles-during-unwinding",
  title: "What Happens When Stack Unwinding Drops a Thread Handle?",
  summary:
    "An out-of-bounds access skips join() in both C++ and Rust. Follow the two handles through cleanup to see why one process aborts and the other keeps running.",
  date: "2026-12-13",
  bucket: "programming-language-investigations",
  pillarTag: "Observability",
} satisfies BlogPost;

export default function ThreadHandlesDuringUnwinding() {
  return (
    <>
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          C++ destroys the handle before entering the catch
        </h2>
        <p>
          Both examples start a worker that prints a line. The main thread
          holds its handle, <code>t1</code>, and accesses index 4 of a
          three-element vector just before it would join the worker.
        </p>
        <CodeBlock language="cpp">
          {`void program() {
    try {
        std::thread t1(task1);
        std::vector<int> data{0,1,2};
        static_cast<void>(data.at(4));
        t1.join();
    } catch (std::exception &ex) {
        cout << "Some error occurred!" << endl;
    }
}`}
        </CodeBlock>
        <p>
          <code>data.at(4)</code> throws <code>std::out_of_range</code>. The main
          thread skips <code>join()</code>, then destroys <code>data</code> and{" "}
          <code>t1</code> in reverse order of construction before entering the
          matching handler. The worker may have already finished printing.
          Its handle is still joinable, so the destructor calls{" "}
          <code>std::terminate()</code>. The default terminate handler calls{" "}
          <code>std::abort()</code>, which ends the whole process.{" "}
          <a className="underline underline-offset-4" href="https://www.sandordargo.com/blog/2026/11/18/ways-to-end-a-cpp-program#stdabort">
            Sandor Dargo on abort and terminate
          </a>
        </p>
        <p>
          The companion C++ function, <code>good_program()</code>, declares{" "}
          <code>t1</code> outside the <code>try</code>. This time the handler
          prints its message because the handle survives unwinding. The
          process still aborts at the function’s closing brace when the
          main thread destroys the unjoined handle. Moving the join below
          the catch lets both paths reach it in this example.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          Rust drops the handle and detaches the worker
        </h2>
        <CodeBlock language="rust">
          {`fn program() {
    let t1 = thread::spawn(task1);
    let data = vec![0, 1, 2];
    let _ = data[4];
    eprintln!("program: about to call join()");
    t1.join().unwrap();
    eprintln!("program: join() returned");
}

fn main() {
    let res = panic::catch_unwind(program);
    eprintln!("caught panic: {}", res.is_err());
    eprintln!("main is still running.");
}`}
        </CodeBlock>
        <p>
          With unwinding enabled, the bounds panic skips both join messages
          and drops the local <code>t1</code> before{" "}
          <code>catch_unwind</code> returns. Dropping a{" "}
          <code>JoinHandle</code> detaches the worker. The worker can keep
          running while the process is alive, and the main thread can
          continue once <code>catch_unwind</code> returns <code>Err</code>.
          Dropping the handle on a normal scope exit follows the same detach
          rule.{" "}
          <a className="underline underline-offset-4" href="https://doc.rust-lang.org/std/thread/struct.JoinHandle.html">
            Rust JoinHandle documentation
          </a>
          {" · "}
          <a className="underline underline-offset-4" href="https://doc.rust-lang.org/std/panic/fn.catch_unwind.html">
            Rust catch_unwind documentation
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          What to look for in the output
        </h2>
        <p>
          Run <code>./run thread-lifetime</code> from the{" "}
          <code>lang-learn</code> repository root. The harness runs the C++
          program in a child process and checks for the expected abort before
          running Rust.{" "}
          <a className="underline underline-offset-4" href="https://github.com/chunyuema/lang-learn/tree/62a4ab8ea3ee2c740f17fd23bf74b51c3b8d9168/examples/thread-lifetime">
            Source and runner
          </a>
        </p>
        <pre className="overflow-x-auto rounded-xl border border-white/10 p-4 text-sm">
          {`libc++abi: terminating
result: process aborted as expected; the harness continues

index out of bounds: the len is 3 but the index is 4
caught panic: true
main is still running.`}
        </pre>
        <p>
          These are selected lines from one run. The Rust panic diagnostic
          comes from the default panic hook, which runs before the panic is
          caught. The worker’s print can appear at different points depending
          on scheduling. Change <code>data[4]</code> to <code>data[2]</code>{" "}
          in Rust to see both join messages and <code>caught panic: false</code>.
        </p>
      </section>
    </>
  );
}
