import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      nav("/dashboard");
    } catch (err) {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="
        flex items-center justify-center
        min-h-screen
        text-white
        bg-black
      "
    >
      <div
        className="
          w-[90%] max-w-md
          p-6
          bg-white/5
          border border-white/10 rounded-2xl
        "
      >

        <h1
          className="
            mb-6
            text-2xl font-bold
          "
        >Login</h1>

        {/* ERROR */}
        {error && (
          <p
            className="
              mb-4 px-3 py-2
              text-sm text-red-400
              bg-red-500/10
              border border-red-500/20 rounded
            "
          >
            {error}
          </p>
        )}

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className="w-full p-2 mb-3 bg-white/5 border border-white/10 rounded"
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          className="w-full p-2 mb-3 bg-white/5 border border-white/10 rounded"
        />

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="
            w-full
            py-2
            bg-indigo-500/30
            border border-indigo-400/30 rounded
            transition disabled:opacity-50
            hover:scale-105
            disabled:cursor-not-allowed
          "
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* REGISTER LINK */}
        <p
          className="
            mt-4
            text-center text-sm text-white/40
          "
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            className="
              text-indigo-400 hover:underline
            "
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}