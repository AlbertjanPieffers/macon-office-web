import { useEffect, useState } from 'react';
import { getMachineStatus, getEvents } from '@/lib/api';

export default function Progress(){
  const [s, setS] = useState<any>({});
  const [log, setLog] = useState<any[]>([]);
  useEffect(()=>{ getMachineStatus().then(setS); getEvents().then(setLog); },[]);
  return (
    <main className="max-w-7xl mx-auto p-6 text-white">
      <h1 className="text-2xl font-semibold mb-4">Progress</h1>
      <pre className="bg-[#0c3550] border border-white/10 rounded-2xl p-4 overflow-auto">{JSON.stringify(s,null,2)}</pre>
      <div className="mt-6 rounded-2xl border border-white/10 bg-[#0c3550] p-4">
        <h2 className="font-semibold mb-2">Recent events</h2>
        <ul className="text-sm space-y-1">
          {log.map((e,i)=><li key={i} className="text-white/80">{e.ts} [{e.level}] {e.msg}</li>)}
        </ul>
      </div>
    </main>
  );
}
