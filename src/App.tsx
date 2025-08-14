import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import TopNav from '@/components/TopNav';
import Protected from '@/components/Protected';
import Dashboard from '@/pages/Dashboard';
import Products from '@/pages/Products';
import Batches from '@/pages/Batches';
import Progress from '@/pages/Progress';
import Settings from '@/pages/Settings';

export default function App(){
  return (
    <BrowserRouter>
      <TopNav/>
      <Protected>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/batches" element={<Batches />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Protected>
    </BrowserRouter>
  );
}
