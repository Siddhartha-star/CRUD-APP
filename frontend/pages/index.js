import { useState } from "react";
import { useRouter } from "next/router";
import api from "../lib/api";
import { setToken, isAuthenticated } from "../utils/auth";
import Navbar from "../components/Navbar";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  if (typeof window !== "undefined" && isAuthenticated()) {
    router.push("/dashboard");
  }

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/login", { email, password });
      setToken(res.data.token);
      router.push("/dashboard");
    } catch (error) {
      setErr(error.response?.data?.error || "Login failed");
    }
  };

  return (
    <>
      <Navbar />
      <main className="center-wrapper">
        <div className="card text-center">
          <h2 className="text-3xl mb-6">Welcome Back</h2>
          {err && <div className="text-red-400 mb-3 font-medium">{err}</div>}

          <form onSubmit={submit} className="flex flex-col items-center">
            <div className="w-full">
              <label className="text-left block text-sm text-gray-200">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="w-full">
              <label className="text-left block text-sm text-gray-200">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="btn-gradient mt-3">Login</button>
          </form>
        </div>
      </main>
    </>
  );
}
