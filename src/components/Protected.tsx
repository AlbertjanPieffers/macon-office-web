import { useEffect, useState } from 'react';
import { supabase } from '@/lib/auth';

export default function Protected({ children }:{children:React.ReactNode}) {
  const [authed, setAuthed] = useState<boolean|null>(null);
  useEffect(()=>{
    supabase.auth.getSession().then(({data})=> setAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session)=> setAuthed(!!session));
    return () => sub.subscription.unsubscribe();
  },[]);
  if (authed === null) return <div className="p-6 text-white">Checking auth…</div>;
  if (!authed) return <LoginForm/>;
  return <>{children}</>;
}

function LoginForm(){
  const [email,setEmail] = useState('');
  const [pwd,setPwd] = useState('');
  const [err,setErr]=useState('');
  const onLogin = async () => {
    setErr('');
    const { error } = await supabase.auth.signInWithPassword({ email, password: pwd });
    if (error) setErr(error.message);
  };
  return (
    <main className="min-h-screen grid place-items-center bg-[#082231] text-white">
      <div className="p-6 rounded-2xl border border-white/10 bg-[#0c3550] w-96">
        <h1 className="text-xl font-semibold mb-4">MACON Office Login</h1>
        {err && <div className="mb-2 text-red-300 text-sm">{err}</div>}
        <input className="w-full mb-2 px-3 py-2 rounded bg-white/10" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full mb-4 px-3 py-2 rounded bg-white/10" type="password" placeholder="Password" value={pwd} onChange={e=>setPwd(e.target.value)} />
        <button onClick={onLogin} className="w-full px-4 py-2 rounded bg-white/20 hover:bg-white/30">Sign in</button>
      </div>
    </main>
  );
}
