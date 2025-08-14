import { useState } from 'react';
import { createBatch } from '@/lib/api';

export default function BatchBuilder() {
  const [items, setItems] = useState<{id:string; name:string; count:number}[]>([]);
  const [meta, setMeta] = useState<any>({ Data2: 'New Batch', Data9: '2', Data8: 'Waiting' });

  const add = (p:any) => {
    const id = p._id ?? p.FileName ?? p.Name ?? '';
    const name = p.Name ?? p.FileName ?? id;
    const i = items.findIndex(x=>x.id===id);
    if (i>=0) { const copy=[...items]; copy[i].count++; setItems(copy); }
    else setItems([...items, {id, name, count:1}]);
  };

  const save = async () => {
    const Data3 = items.map(x=>`${x.id}x${x.count}`).join(', ');
    await createBatch({ ...meta, Data3 });
    setItems([]);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0c3550] text-white p-4 shadow-xl">
      <div className="grid grid-cols-1 gap-3">
        <input className="bg-white/10 rounded px-3 py-2" placeholder="Batch name" value={meta.Data2 ?? ''} onChange={e=>setMeta((m:any)=>({...m, Data2:e.target.value}))} />
        <div className="flex gap-2">
          <input className="bg-white/10 rounded px-3 py-2" placeholder="Priority (Data9)" value={meta.Data9 ?? ''} onChange={e=>setMeta((m:any)=>({...m, Data9:e.target.value}))} />
          <input className="bg-white/10 rounded px-3 py-2" placeholder="Laser power (Data11)" value={meta.Data11 ?? ''} onChange={e=>setMeta((m:any)=>({...m, Data11:e.target.value}))} />
        </div>
        <div className="rounded bg-white/5 p-3 min-h-40">
          <div className="text-white/70 mb-2">Batch contents</div>
          {items.length ? items.map((x)=>(
            <div key={x.id} className="flex items-center justify-between py-1">
              <span>{x.name}</span>
              <div className="flex items-center gap-2">
                <button onClick={()=>setItems(items.map(i=>i.id===x.id?{...i,count:Math.max(1,i.count-1)}:i))} className="px-2 rounded bg-white/10">-</button>
                <span>{x.count}</span>
                <button onClick={()=>setItems(items.map(i=>i.id===x.id?{...i,count:i.count+1}:i))} className="px-2 rounded bg-white/10">+</button>
                <button onClick={()=>setItems(items.filter(i=>i.id!==x.id))} className="px-2 rounded bg-white/10">x</button>
              </div>
            </div>
          )) : <div className="text-white/60">No items yet.</div>}
        </div>
        <button onClick={save} className="self-end px-4 py-2 rounded bg-white/20 hover:bg-white/30">Save Batch</button>
      </div>
    </div>
  );
}
