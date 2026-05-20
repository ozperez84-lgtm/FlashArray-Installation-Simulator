'use client';
import { progress, SimState } from '../lib/engine';

const labels: Record<string, string> = {
  overall: 'Overall', readiness: 'Readiness', hardware: 'Hardware', controllers: 'Controllers',
  identity: 'Identity', network: 'Network', dns: 'DNS', ntp: 'NTP', pure1: 'Pure1',
  fusion: 'Fusion', file: 'File', replication: 'Replication', cloud: 'Cloud'
};

export default function HealthDashboard({ state }: { state: SimState }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[.28em] text-pure-orange">Purity Health</p>
        <span className="text-sm text-zinc-400">{progress(state)}% complete</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {Object.entries(state.health).map(([k, v]) => (
          <div key={k} className={`rounded-xl border p-3 ${v === 'healthy' ? 'border-green-500/30 bg-green-500/10 text-green-300' : v === 'warning' ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300' : v === 'critical' ? 'border-red-500/30 bg-red-500/10 text-red-300' : 'border-zinc-800 bg-black/40 text-zinc-500'}`}>
            <p className="text-[10px] uppercase opacity-70">{labels[k] || k}</p>
            <p className="font-semibold capitalize">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
