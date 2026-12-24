import { useState } from "react";
import api from "../api";

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isRegister) await api("/auth/register", "POST", form);
      const data = await api("/auth/login", "POST", form);
      localStorage.setItem("token", data.token);
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <form className="box login" onSubmit={submit}>
      <h2>{isRegister ? "Register" : "Login"}</h2>
      {isRegister && <input name="name" placeholder="Name" value={form.name} onChange={change} required />}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} minLength={6} required />
      {error && <p className="error">{error}</p>}
      <button disabled={busy}>{busy ? "Please wait..." : isRegister ? "Register" : "Login"}</button>
      <button type="button" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Have an account? Login" : "New user? Register"}
      </button>
    </form>
  );
}
