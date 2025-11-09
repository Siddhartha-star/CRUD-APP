import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "../lib/api";
import Navbar from "../components/Navbar";
import { isAuthenticated } from "../utils/auth";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) router.push("/");
    else fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get("/users/profile");
      setUser(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load profile.");
    }
  };

  if (!user && !error)
    return (
      <>
        <Navbar />
        <main className="center-wrapper">
          <div className="card text-center">
            <p className="text-gray-300">Loading profile...</p>
          </div>
        </main>
      </>
    );

  return (
    <>
      <Navbar />
      <main className="center-wrapper">
        <div className="card text-center max-w-lg">
          <h2 className="text-3xl font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            User Profile
          </h2>

          {error ? (
            <p className="text-red-400">{error}</p>
          ) : (
            <>
              <p className="text-lg mb-3">
                <span className="font-semibold text-cyan-400">Name:</span>{" "}
                {user.name}
              </p>
              <p className="text-lg mb-3">
                <span className="font-semibold text-cyan-400">Email:</span>{" "}
                {user.email}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Account Created: {new Date(user.createdAt).toLocaleString()}
              </p>
            </>
          )}
        </div>
      </main>
    </>
  );
}
