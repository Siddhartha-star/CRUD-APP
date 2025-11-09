import { useState } from "react";
import { useRouter } from "next/router";
import api from "../lib/api";
import Navbar from "../components/Navbar";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (password.length < 6) return setErr("Password must be at least 6 characters");
    try {
      await api.post("/auth/register", { name, email, password });
      router.push("/");
    } catch (error) {
      setErr(error.response?.data?.error || "Registration failed");
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="card w-full max-w-md p-8">
          <h2 className="text-3xl font-semibold text-center mb-6 text-[#ff512f]">Create an Account</h2>
          {err && <div className="text-red-600 mb-2 text-center">{err}</div>}
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter a strong password" />
            </div>
            <button className="btn-gradient w-full mt-4">Register</button>
          </form>
        </div>
      </main>
    </>
  );
}
