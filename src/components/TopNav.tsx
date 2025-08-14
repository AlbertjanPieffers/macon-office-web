import { Link, NavLink } from 'react-router-dom';

export default function TopNav() {
  const item = "px-3 py-2 rounded-lg hover:bg-white/5";
  const active = ({isActive}:{isActive:boolean}) => isActive ? item + " bg-white/10" : item;
  return (
    <header className="sticky top-0 z-20 backdrop-blur bg-gradient-to-b from-[#0b2938] to-transparent border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between text-white">
        <Link to="/" className="font-semibold">MACON Office</Link>
        <nav className="flex gap-1">
          <NavLink to="/dashboard" className={active}>Dashboard</NavLink>
          <NavLink to="/products" className={active}>Products</NavLink>
          <NavLink to="/batches" className={active}>Batches</NavLink>
          <NavLink to="/progress" className={active}>Progress</NavLink>
          <NavLink to="/settings" className={active}>Settings</NavLink>
        </nav>
      </div>
    </header>
  );
}
