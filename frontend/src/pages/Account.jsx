import { useAuth } from "../context/AuthContext";

function Account() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-16">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
        My Account
      </p>

      <h1 className="mb-8 font-serif text-4xl">Welcome, {user?.name}</h1>

      <div className="max-w-lg border border-[#d8c8b5] p-6">
        <p className="mb-4 text-sm text-muted">Account Information</p>

        <div className="space-y-3 text-sm">
          <p>
            <strong>Name:</strong> {user?.name}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Role:</strong> {user?.role}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 bg-olive-900 px-6 py-3 text-sm uppercase tracking-widest text-white transition hover:bg-[#51483f]"
        >
          Logout
        </button>
      </div>
    </main>
  );
}

export default Account;
