import React from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axios";

export default function Login() {
  const [email, setEmail] = React.useState("alice@example.com");
  const [password, setPassword] = React.useState("StrongPass!123");
  const [error, setError] = React.useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("jwt", data.token);
      navigate("/exams");
    } catch (e) {
      setError(e.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h3 className="text-lg font-semibold mb-4">Login</h3>
      {error && <div className="text-sm text-rose-600 mb-3">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Email</label>
          <input className="w-full border rounded p-2" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/>
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input className="w-full border rounded p-2" value={password} onChange={e=>setPassword(e.target.value)} type="password" required/>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-primary text-white rounded">Login</button>
          <Link to="/register" className="text-sm text-primary">Register</Link>
        </div>
      </form>
    </div>
  );
}
