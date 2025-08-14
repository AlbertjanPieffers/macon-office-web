import MachineProgressCard from '@/pages/_fragments/MachineProgressCard';

export default function Dashboard(){
  return (
    <main className="max-w-7xl mx-auto p-6 text-white">
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MachineProgressCard />
      </div>
    </main>
  );
}
