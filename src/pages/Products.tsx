import ProductsTable from '@/pages/_fragments/ProductsTable';

export default function Products(){
  return (
    <main className="max-w-7xl mx-auto p-6 text-white">
      <h1 className="text-2xl font-semibold mb-4">Products</h1>
      <ProductsTable />
    </main>
  );
}
