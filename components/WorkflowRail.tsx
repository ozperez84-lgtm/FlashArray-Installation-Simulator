'use client';
import { phases, steps } from '../data/workflow';
import { activePhaseIndex, SimState } from '../lib/engine';

export default function WorkflowRail({ state, jump }: { state: SimState; jump: (id: string) => void }) {
  const activeIdx = activePhaseIndex(state);
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4">
      <p className="text-xs uppercase tracking-[.28em] text-pure-orange">Install Workflow</p>
      <div className="mt-4 space-y-3">
        {phases.map((phase, idx) => {
          const phaseSteps = steps.filter(s => s.phase === phase.id);
          const done = phaseSteps.every(s => state.completed[s.id]);
          const active = idx === activeIdx;
          return (
            <div key={phase.id} className={`rounded-xl border p-3 ${active ? 'border-orange-500 bg-orange-500/10' : done ? 'border-green-500/30 bg-green-500/5' : 'border-zinc-800 bg-black/30'}`}>
              <div className="flex items-center justify-between">
                <button onClick={() => jump(phaseSteps[0]?.id)} className="text-left font-semibold">{phase.label}</button>
                <span className={done ? 'text-pure-green' : active ? 'text-pure-orange' : 'text-zinc-500'}>{done ? 'Done' : active ? 'Active' : 'Locked'}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">{phase.description}</p>
              <div className="mt-2 text-xs text-zinc-500">{phaseSteps.filter(s => state.completed[s.id]).length}/{phaseSteps.length} steps</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
