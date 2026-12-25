import { inlineRuns } from "@/lib/lessons/types";

/** Text with `backtick` runs shown as inline code. */
export default function InlineCode({ text }: { text: string }) {
  return (
    <>
      {inlineRuns(text).map((r, i) =>
        r.code ? <code key={i} className="rounded bg-black/40 px-1 font-mono text-[0.9em] [font-variant-ligatures:none]">{r.text}</code> : <span key={i}>{r.text}</span>,
      )}
    </>
  );
}
