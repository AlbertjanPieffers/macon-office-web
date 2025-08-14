import { useEffect, useState } from 'react';
import { getMachineStatus } from '@/lib/api';

export default function MachineProgressCard() {
  const [s, setS] = useState<{state:string; progressPct?:number; currentProduct?:string; eta?:string}>({state:"Idle"});
  useEffect(() => { getMachineStatus().then(setS).catch(console.error); }, []);
  return (
    <div className="p-5 rounded-2xl bg-[#0c3550] text-white shadow-xl border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Machine Progress</h3>
        <span className="text-xs opacity-80">{s.state}</span>
      </div>
      <div className="text-sm opacity-90">Current: {s.currentProduct ?? "-"}</div>
      <div className="h-2 mt-3 rounded bg-white/10 overflow-hidden">
        <div className="h-full bg-white/80" style={{width: `${s.progressPct ?? 0}%`}} />
      </div>
      <div className="text-xs mt-2 opacity-80">ETA: {s.eta ? new Date(s.eta).toLocaleString() : "-"}</div>
    </div>
  );
}
