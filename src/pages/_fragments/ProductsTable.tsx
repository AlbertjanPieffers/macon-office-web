import { useEffect, useState } from 'react';
import { getProducts } from '@/lib/api';

export default function ProductsTable() {
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [profile, setProfile] = useState('');

  useEffect(() => { getProducts(q, profile).then(setRows).catch(console.error); }, [q, profile]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0c3550] text-white p-4 shadow-xl">
      <div className="flex gap-2 mb-3">
        <input className="bg-white/10 rounded px-3 py-2 w-64" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
        <input className="bg-white/10 rounded px-3 py-2 w-48" placeholder="Profile..." value={profile} onChange={e=>setProfile(e.target.value)} />
      </div>
      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead className="text-white/80">
            <tr><th className="text-left p-2">Name</th><th className="text-left p-2">Profile</th><th className="text-left p-2">Length</th></tr>
          </thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={r._id ?? i} className="border-t border-white/10 hover:bg-white/5">
                <td className="p-2">{r.Name ?? r.FileName}</td>
                <td className="p-2">{r.Profile ?? r.Data8 ?? "-"}</td>
                <td className="p-2">{r.Length ?? r.Data4 ?? "-"}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={3} className="p-6 text-center text-white/60">No products</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
