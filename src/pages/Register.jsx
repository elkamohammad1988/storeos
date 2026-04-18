import { useState } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    password: "", confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleRegister(e) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await sendEmailVerification(user);
      await setDoc(doc(db, "users", user.uid), {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        email: form.email,
        role: "user",
        plan: "free",
        createdAt: Date.now(),
      });
      toast.success("Account created 🚀");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="
        flex items-center justify-center
        min-h-screen
        p-4
        text-white
        bg-black
      "
    >
      <form
        onSubmit={handleRegister}
        className="
          w-full max-w-md
          space-y-4 p-6
          bg-white/5
          rounded-xl border border-white/10
        "
      >
        <h1
          className="
            mb-2
            text-2xl font-bold
          "
        >Create account</h1>

        {/* NAME */}
        <div
          className="
            grid grid-cols-2
            gap-3
          "
        >
          <input
            placeholder="First Name"
            value={form.firstName}
            onChange={set("firstName")}
            autoComplete="given-name"
            className="
              input
            "
            /
          >
          <input
            placeholder="Last Name"
            value={form.lastName}
            onChange={set("lastName")}
            autoComplete="family-name"
            className="
              input
            "
            /
          >
        </div>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={set("email")}
          autoComplete="email"
          className="
            input
          "
          /
        >

        {/* PHONE */}
        <input
          type="tel"
          placeholder="Phone"
          value={form.phone}
          onChange={set("phone")}
          autoComplete="tel"
          className="
            input
          "
          /
        >

        {/* PASSWORD */}
        <div
          className="
            relative
          "
        >
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={form.password}
            onChange={set("password")}
            autoComplete="new-password"
            className="
              pr-10
              input
            "
            /
          >
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* CONFIRM PASSWORD */}
        <div
          className="
            relative
          "
        >
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={set("confirmPassword")}
            autoComplete="new-password"
            className="
              pr-10
              input
            "
            /
          >
          <button
            type="button"
            onClick={() => setShowConfirmPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            py-2.5
            font-semibold
            bg-indigo-600 hover:bg-indigo-700
            rounded-lg
            disabled:opacity-50 transition
          "
        >
          {loading ? "Creating account..." : "Register"}
        </button>

        <p
          className="
            text-center text-sm text-white/40
          "
        >
          Already have an account?{" "}
          <Link
            to="/login"
            className="
              text-indigo-400 hover:underline
            "
          >Login</Link>
        </p>
      </form>

      <style>{`
        .input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          outline: none;
        }
        .input:focus { border-color: rgb(99 102 241 / 0.6); }
      `}</style>
    </div>
  );
}