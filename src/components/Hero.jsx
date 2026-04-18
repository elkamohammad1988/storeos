import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const MotionH1 = motion.h1;
const MotionP = motion.p;
const MotionDiv = motion.div;

export default function Hero() {
  const { user, userData } = useAuth();

  return (
    <section
      id="hero"
      className="
        flex flex-col items-center justify-center
        min-h-[70vh]
        px-4
        text-center
      "
    >
      <MotionH1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="
          text-3xl md:text-6xl font-bold
        "
      >
        Build SaaS Like a Pro 🚀
      </MotionH1>

      <MotionP
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="
          max-w-xl
          mt-4
          text-gray-400
        "
      >
        Ultra modern SaaS architecture with auth, payments & scaling system.
      </MotionP>

      {user && (
        <MotionDiv
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="
            mt-6 px-4 py-2
            bg-white/5
            rounded-xl border border-white/10
          "
        >
          Plan: {userData?.plan ?? "Free"}
        </MotionDiv>
      )}
    </section>
  );
}