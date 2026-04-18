import { motion } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import { FiLogOut } from "react-icons/fi"
import UpgradeButton from "./UpgradeButton"

export default function Navbar() {
  const { user, userData, logout } = useAuth()

  return (
    <motion
      .nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        flex flex-col md:flex-row items-center justify-between
        px-4 md:px-10 py-4
        bg-black/60
        border-b border-white/10
        backdrop-blur-xl
      "
    >

      {/* LEFT */}
      <motion
        .div
        whileHover={{ scale: 1.05 }}
        className="
          flex items-center
          gap-3
        "
      >
        <h1
          className="
            font-bold text-lg
          "
        >SAAS PORTFOLIO</h1>

        {user && (
          <span
            className="
              px-2 py-1
              text-xs
              bg-white/10
              rounded-full border border-white/10
            "
          >
            {userData?.plan}
          </span>
        )}
      </motion.div>

      {/* CENTER */}
      <div
        className="
          hidden md:flex
          text-sm
          opacity-70
          gap-6
        "
      >
        <a href="#hero">Home</a>
        <a href="#projects">Projects</a>
        <a href="#ai">AI</a>
      </div>

      {/* RIGHT */}
      <div
        className="
          flex items-center
          mt-3 md:mt-0
          gap-3
        "
      >

        {user && userData?.plan === "free" && (
          <UpgradeButton />
        )}

        <motion
          .button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={logout}
          className="
            flex items-center
            px-3 py-2
            text-red-300
            bg-red-500/10
            rounded-lg border border-red-400/20
            gap-2
          "
        >
          <FiLogOut />
          Logout
        </motion.button>

      </div>
    </motion.nav>
  )
}