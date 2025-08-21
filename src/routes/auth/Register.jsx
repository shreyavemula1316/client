import React from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axios";

export default function Register() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/register", { fullName, email, password });
      localStorage.setItem("jwt", data.token);
      navigate("/exams");
    } catch (e) {
      setError(e.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h3 className="text-lg font-semibold mb-4">Register</h3>
      {error && <div className="text-sm text-rose-600 mb-3">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Name</label>
          <input className="w-full border rounded p-2" value={fullName} onChange={e=>setFullName(e.target.value)} required/>
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input className="w-full border rounded p-2" value={email} onChange={e=>setEmail(e.target.value)} type="email" required/>
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input className="w-full border rounded p-2" value={password} onChange={e=>setPassword(e.target.value)} type="password" required/>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-primary text-white rounded">Create account</button>
          <Link to="/login" className="text-sm text-primary">Have an account?</Link>
        </div>
      </form>
    </div>
  );
}
