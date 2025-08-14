import { CONFIG } from './config';
import { getJwt } from './auth';

async function api(path: string, init?: RequestInit) {
  const t = await getJwt();
  const headers = { ...(init?.headers || {}), 'Content-Type':'application/json' };
  if (t) (headers as any).Authorization = `Bearer ${t}`;
  const r = await fetch(`${CONFIG.API_BASE}${path}`, { ...init, headers, credentials: 'omit' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export const getProducts = (q='', profile='') => api(`/products?q=${encodeURIComponent(q)}&profile=${encodeURIComponent(profile)}`);
export const getBatches  = () => api(`/batches`);
export const createBatch = (b:any) => api(`/batches`, { method: 'POST', body: JSON.stringify(b) });
export const getMachineStatus = () => api(`/machine/status`);
export const getEvents = () => api(`/machine/events`);
export const listMaconFiles = (sub='Products') => api(`/files/list?sub=${encodeURIComponent(sub)}`);
export const downloadMaconFileUrl = (relPath:string) => `${CONFIG.API_BASE}/files/download?path=${encodeURIComponent(relPath)}`;
