export default function Settings(){
  return (
    <main className="max-w-3xl mx-auto p-6 text-white">
      <h1 className="text-2xl font-semibold mb-4">Settings</h1>
      <div className="rounded-2xl border border-white/10 bg-[#0c3550] p-4">
        <div className="text-white/80">Use environment variables VITE_API_BASE, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY.</div>
      </div>
    </main>
  );
}
