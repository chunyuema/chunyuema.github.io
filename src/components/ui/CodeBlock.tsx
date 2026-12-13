import hljs from "highlight.js/lib/core";
import armAssembly from "highlight.js/lib/languages/armasm";
import c from "highlight.js/lib/languages/c";
import cpp from "highlight.js/lib/languages/cpp";
import rust from "highlight.js/lib/languages/rust";
import x86Assembly from "highlight.js/lib/languages/x86asm";
import "highlight.js/styles/github-dark.css";

const grammars = {
  c,
  cpp,
  rust,
  armasm: armAssembly,
  x86asm: x86Assembly,
};

const highlighter = hljs.newInstance();
for (const [language, grammar] of Object.entries(grammars)) {
  highlighter.registerLanguage(language, grammar);
}

export default function CodeBlock({
  language,
  children,
}: {
  language: keyof typeof grammars;
  children: string;
}) {
  const { value } = highlighter.highlight(children, { language });

  return (
    <pre className="overflow-hidden rounded-xl border border-white/10 text-sm">
      <code
        className={`hljs language-${language}`}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </pre>
  );
}
