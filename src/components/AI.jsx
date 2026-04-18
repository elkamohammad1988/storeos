import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function AI() {
  const { userData } = useAuth();

  return (
    <section
      id="ai"
      className="
        px-4 md:px-20 py-20
      "
    >
      <h2
        className="
          mb-6
          text-2xl font-bold
        "
      >AI Assistant</h2>

      <motion
        .div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="
          p-6
          bg-white/5
          rounded-2xl border border-white/10
        "
      >
        <p
          className="
            text-gray-400
          "
        >AI feature locked behind Pro plan</p>

        {userData?.plan === "pro" ? (
          <motion
            .button
            whileHover={{ scale: 1.05 }}
            className="
              mt-4 px-4 py-2
              bg-green-500/10
              rounded-lg border border-green-400/20
            "
          >
            Start AI Chat 🤖
          </motion.button>
        ) : (
          <p
            className="
              mt-4
              text-red-300 text-sm
            "
          >Upgrade required</p>
        )}
      </motion.div>
    </section>
  );
}
