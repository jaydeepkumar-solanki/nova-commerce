import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Login form data:", formData);
  };

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">
            Welcome Back
          </p>

          <h1 className="font-serif text-4xl">Sign In</h1>

          <p className="mt-3 text-sm text-muted">
            Sign in to continue your NOVA experience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-2 block text-sm">Email Address</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border border-[#d8c8b5] bg-transparent px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full border border-[#d8c8b5] bg-transparent px-4 py-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-olive-950 px-6 py-4 text-sm uppercase tracking-widest text-white transition hover:bg-[#51483f]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-primary underline underline-offset-4"
          >
            Create Account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
