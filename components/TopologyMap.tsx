'use client';
import { SimState } from '../lib/engine';

export default function TopologyMap({ state }: { state: SimState }) {
  const done = state.completed;
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <p className="text-xs uppercase tracking-[.28em] text-pure-orange">Live Topology</p>
      <div className="mt-4 grid gap-4 md:grid-cols-4">
        <Node title="Chicago DC1" subtitle="FA-X50R4-CHI01" status={done['ct1-network'] ? 'healthy' : done['power-on'] ? 'booting' : 'pending'} />
        <Link active={done.activecluster || done.activedr || done['async-replication']} label="Replication" />
        <Node title="Dallas DR" subtitle="FA-DR01" status={done.activecluster || done.activedr ? 'healthy' : 'pending'} />
        <div className="grid gap-2">
          <Node title="AWS" subtitle="us-east-1 CBS" status={done['cbs-aws'] ? 'healthy' : 'pending'} />
          <Node title="Azure" subtitle="eastus CBS" status={done['cbs-azure'] ? 'healthy' : 'pending'} />
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <Mini title="Fusion Fleet" active={done['fusion-register']} complete={done['fusion-provision']} />
        <Mini title="SMB / NFS File" active={done['file-enable']} complete={done['file-smb'] && done['file-nfs']} />
        <Mini title="Pure1 Support" active={done.support} complete={done.support} />
      </div>
    </div>
  );
}

function Node({ title, subtitle, status }: { title: string; subtitle: string; status: string }) {
  const cls = status === 'healthy' ? 'border-green-500/40 bg-green-500/10' : status === 'booting' ? 'border-yellow-500/40 bg-yellow-500/10' : 'border-zinc-800 bg-black/40';
  return <div className={`rounded-2xl border p-4 ${cls}`}><p className="font-bold">{title}</p><p className="text-sm text-zinc-400">{subtitle}</p><p className="mt-2 text-xs capitalize text-zinc-300">{status}</p></div>
}
function Link({ active, label }: { active?: boolean; label: string }) {
  return <div className="flex items-center justify-center"><div className={`h-1 w-full rounded-full ${active ? 'bg-pure-orange shadow-glow' : 'bg-zinc-800'}`} /><span className="absolute rounded-full bg-zinc-950 px-2 text-xs text-zinc-400">{label}</span></div>
}
function Mini({ title, active, complete }: { title: string; active?: boolean; complete?: boolean }) {
  return <div className={`rounded-xl border p-3 ${complete ? 'border-green-500/30 bg-green-500/10' : active ? 'border-yellow-500/30 bg-yellow-500/10' : 'border-zinc-800 bg-black/40'}`}><p className="font-semibold">{title}</p><p className="text-xs text-zinc-400">{complete ? 'Validated' : active ? 'In progress' : 'Pending'}</p></div>
}
