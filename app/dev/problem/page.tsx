"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CodeEditor from "@/components/CodeEditor";
import StatementPanel from "@/components/StatementPanel";
import VerdictPanel from "@/components/VerdictPanel";
import { DEFAULT_EDITOR_SETTINGS } from "@/lib/editor/settings";
import { compileCpp, runWasm } from "@/lib/judge/client";
import { judgeProblem } from "@/lib/judge/judge";
import { DraftAutosaver } from "@/lib/save/autosave";
import { IdbBackend } from "@/lib/save/idb";
import { SaveService } from "@/lib/save/service";
import { parseStatement } from "@/lib/ui/statement";
import { buildVerdictView, type VerdictView } from "@/lib/ui/verdictView";
import { problemCatalog } from "@/content/gyms/catalog";
import type { CatalogProblem } from "@/content/gyms/catalogTypes";
import { starterFor } from "@/lib/judge/starter";
import type { TestCase } from "@/lib/judge/verdict";

const DEFAULT_ID = "crate-brackets";

/** Battle-code UI playground (A5b) for any catalogue problem: `/dev/problem/?id=<problem id>`. */
export default function DevProblem() {
  const [loaded, setLoaded] = useState<{ kit: CatalogProblem; tests: TestCase[] } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let alive = true;
    const load = async () => {
      const id = new URLSearchParams(window.location.search).get("id") ?? DEFAULT_ID;
      if (!Object.hasOwn(problemCatalog, id)) throw new Error(`Unknown problem "${id}"`);
      const kit = problemCatalog[id];
      const tests = await kit.loadTests();
      if (alive) setLoaded({ kit, tests });
    };
    const open = () => {
      setLoaded(null);
      load().catch((e) => alive && setError(String(e)));
    };
    // `scripts/audit-judge.mjs` changes the id through the history, which keeps the loaded compiler.
    window.addEventListener("popstate", open);
    load().catch((e) => alive && setError(String(e)));
    return () => {
      alive = false;
      window.removeEventListener("popstate", open);
    };
  }, []);
  return loaded ? <Playground key={loaded.kit.meta.id} kit={loaded.kit} allTests={loaded.tests} /> : <main className="p-3"><p role="status">{error || "Loading the problem…"}</p></main>;
}

/** Statement + editor + Run (visible tests) / Submit (all hidden tests). */
function Playground({ kit, allTests }: { kit: CatalogProblem; allTests: TestCase[] }) {
  const { meta } = kit;
  const statement = useMemo(() => parseStatement(kit.statement), [kit]);
  const starter = useMemo(() => starterFor(meta.spec), [meta]);
  const visible = useMemo(() => allTests.filter((t) => t.group === "basic"), [allTests]);
  const [code, setCode] = useState(starter);
  const [view, setView] = useState<VerdictView | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const saver = useRef<DraftAutosaver | null>(null);

  // Restore the saved draft, then autosave edits every 5 s and when the tab is hidden or closed.
  useEffect(() => {
    let alive = true;
    const svc = new SaveService(new IdbBackend());
    const a = new DraftAutosaver(svc, meta.id, starter);
    saver.current = a;
    svc.loadDraft(meta.id).then((d) => {
      if (!alive || !d || d.code === starter) return;
      a.markSaved(d.code);
      setCode(d.code);
      setNote("Draft restored");
    }).catch(() => {});
    const onHide = () => { if (document.visibilityState === "hidden") void a.flush(); };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", onHide);
      void a.dispose();
    };
  }, [meta, starter]);

  function edit(c: string) {
    setCode(c);
    saver.current?.update(c);
  }

  async function judge(tests: TestCase[]) {
    setBusy(true);
    setView(null);
    const r = await judgeProblem(meta.spec, code, tests, { timeLimitMs: meta.timeLimitMs }, { compile: (s) => compileCpp(s), run: runWasm });
    setView(buildVerdictView(r, tests));
    setBusy(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-3 p-3 lg:h-dvh">
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="max-h-[40dvh] min-h-0 min-w-0 lg:max-h-none"><StatementPanel statement={statement} badge={<span className="px-btn px-2 text-xs">{meta.difficulty}</span>} /></div>
        <div className="flex min-h-0 min-w-0 flex-col gap-3">
          <div className="h-[45dvh] min-h-0 lg:h-auto lg:flex-1"><CodeEditor value={code} onChange={edit} settings={DEFAULT_EDITOR_SETTINGS} /></div>
          <div className="flex gap-2">
            <button className="px-btn min-h-11 flex-1" disabled={busy} onClick={() => judge(visible)}>Run ({visible.length})</button>
            <button className="px-btn px-btn-primary min-h-11 flex-1" disabled={busy} onClick={() => judge(allTests)}>{busy ? "Judging…" : `Submit (${allTests.length})`}</button>
          </div>
          {note && <p className="text-xs opacity-70" data-testid="draft-note">{note}</p>}
          <VerdictPanel view={view} />
        </div>
      </div>
    </main>
  );
}
