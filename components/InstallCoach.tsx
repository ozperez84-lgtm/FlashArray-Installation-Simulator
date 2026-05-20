'use client';
import { currentStep, completeStep, SimState } from '../lib/engine';

export default function InstallCoach({ state, setState }: { state: SimState; setState: (s: SimState) => void }) {
  const step = currentStep(state);
  const completeFieldAction = () => setState(completeStep(state, step.id));

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <p className="text-xs uppercase tracking-[.28em] text-pure-orange">Senior Engineer Walkthrough</p>
      <h2 className="mt-2 text-2xl font-black">{step.title}</h2>
      <p className="mt-2 text-sm text-zinc-300">{step.outcome}</p>

      <div className="mt-4 rounded-xl border border-zinc-800 bg-black/50 p-3">
        <p className="text-xs uppercase text-zinc-500">Field Action</p>
        <p className="mt-1 text-sm text-white">{step.fieldAction}</p>
      </div>

      {step.command && (
        <div className="mt-3 rounded-xl border border-green-500/30 bg-green-500/10 p-3">
          <p className="text-xs uppercase text-green-300">Guided Command</p>
          <pre className="mt-1 overflow-x-auto text-xs text-pure-green">{step.command}</pre>
        </div>
      )}

      <div className="mt-4 grid gap-3">
        <Info title="Why this matters" body={step.why} />
        <Info title="Common failure" body={step.commonFailure} />
        <div>
          <p className="text-xs uppercase text-zinc-500">Validation Gate</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-300">
            {step.validate.map(v => <li key={v}>✓ {v}</li>)}
          </ul>
        </div>
      </div>

      {!step.command && (
        <button onClick={completeFieldAction} className="mt-5 w-full rounded-xl bg-pure-orange px-4 py-3 font-bold text-black hover:opacity-90">
          Complete Field Action
        </button>
      )}
    </div>
  );
}

function Info({ title, body }: { title: string; body: string }) {
  return <div><p className="text-xs uppercase text-zinc-500">{title}</p><p className="mt-1 text-sm text-zinc-300">{body}</p></div>
}
