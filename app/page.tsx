'use client';

import { useEffect, useState } from 'react';
import WorkflowRail from '../components/WorkflowRail';
import InstallCoach from '../components/InstallCoach';
import TerminalPane from '../components/TerminalPane';
import HealthDashboard from '../components/HealthDashboard';
import TopologyMap from '../components/TopologyMap';
import EventFeed from '../components/EventFeed';
import RackView from '../components/RackView';
import { initialState, progress, SimState } from '../lib/engine';
import { steps } from '../data/workflow';

const STORAGE = 'fa-true-install-environment-v1';

export default function Home() {
  const [state, setState] = useState<SimState>(initialState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE);
      if (saved) setState(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE, JSON.stringify(state));
  }, [state, loaded]);

  function reset() {
    setState(initialState);
    localStorage.removeItem(STORAGE);
  }

  function jump(id: string) {
    const step = steps.find(s => s.id === id);
    if (step) setState({ ...state, activeStepId: id, events: [`Navigation: opened ${step.title}.`, ...state.events].slice(0, 20) });
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,90,0,.22),transparent_28%),linear-gradient(180deg,#060606,#050505)] p-4 md:p-6">
      <div className="mx-auto max-w-[1800px] space-y-5">
        <header className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-5 shadow-glow">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[.35em] text-pure-orange">FlashArray True Installation Environment</p>
              <h1 className="mt-2 text-4xl font-black tracking-tight">ACME Healthcare Deployment Lab</h1>
              <p className="mt-2 max-w-4xl text-zinc-300">Walk through a realistic FlashArray implementation from pre-install planning through rack/cabling, bring-up, core services, Fusion, File Services, Replication, CBS targets, and final health validation.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-zinc-800 bg-black/40 px-4 py-3">
                <p className="text-xs text-zinc-500">Install Progress</p>
                <p className="text-2xl font-black text-pure-orange">{progress(state)}%</p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-black/40 px-4 py-3">
                <p className="text-xs text-zinc-500">Score</p>
                <p className="text-2xl font-black text-pure-green">{state.score}</p>
              </div>
              <button onClick={reset} className="rounded-2xl border border-orange-500/40 px-5 py-3 font-bold text-orange-200 hover:bg-orange-500/10">Reset Lab</button>
            </div>
          </div>
        </header>

        <section className="grid gap-5 xl:grid-cols-[330px_1fr_420px]">
          <WorkflowRail state={state} jump={jump} />

          <div className="space-y-5">
            <TopologyMap state={state} />
            <div className="grid gap-5 2xl:grid-cols-2">
              <TerminalPane state={state} setState={setState} />
              <RackView state={state} />
            </div>
            <EventFeed state={state} />
          </div>

          <div className="space-y-5">
            <InstallCoach state={state} setState={setState} />
            <HealthDashboard state={state} />
          </div>
        </section>
      </div>
    </main>
  );
}
