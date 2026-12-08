import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-16">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
        NOVA Administration
      </p>

      <h1 className="font-serif text-4xl">Admin Dashboard</h1>

      <p className="mt-4 text-muted">
        Welcome, {user?.name}. Manage your NOVA Commerce store here.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="border border-[#d8c8b5] p-6">
          <h2 className="font-serif text-xl">Products</h2>
          <p className="mt-2 text-sm text-muted">Manage your store products.</p>
        </div>

        <div className="border border-[#d8c8b5] p-6">
          <h2 className="font-serif text-xl">Orders</h2>
          <p className="mt-2 text-sm text-muted">
            View and manage customer orders.
          </p>
        </div>

        <div className="border border-[#d8c8b5] p-6">
          <h2 className="font-serif text-xl">Customers</h2>
          <p className="mt-2 text-sm text-muted">Manage customer accounts.</p>
        </div>
      </div>
    </main>
  );
}

export default AdminDashboard;
