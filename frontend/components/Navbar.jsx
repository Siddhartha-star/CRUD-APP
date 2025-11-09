import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { isAuthenticated, removeToken } from "../utils/auth";

export default function Navbar() {
  const router = useRouter();
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    setLogged(isAuthenticated());
  }, []);

  const logout = () => {
    removeToken();
    setLogged(false);
    router.push("/");
  };

  return (
    <nav className="py-4 px-8 flex justify-between items-center">
      <h1 className="text-2xl font-semibold flex items-center gap-2">
        🌙 <span className="text-gradient">CRUD App</span>
      </h1>

      <div className="flex gap-4 items-center">
        {!logged ? (
          <>
            <Link href="/" className="nav-btn">
              Login
            </Link>
            <Link href="/register" className="nav-btn">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link href="/dashboard" className="nav-btn">
              Dashboard
            </Link>
            <Link href="/profile" className="nav-btn">
              Profile
            </Link>
            <button onClick={logout} className="nav-btn bg-red-500 hover:bg-red-600">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
