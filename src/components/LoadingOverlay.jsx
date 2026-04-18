import { motion } from "framer-motion";

export default function LoadingOverlay() {
  return (
    <div
      className="
        fixed inset-0 z-50 flex items-center justify-center
        bg-black/70
        backdrop-blur-md
      "
    >
      <motion
        .div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="
          flex flex-col items-center
          gap-4
        "
      >
        {/* Spinner */}
        <div
          className="
            relative
            w-14 h-14
          "
        >
          <div
            className="
              absolute inset-0
              rounded-full border-4 border-white/10
            "
          ></div>

          <motion
            .div
            className="
              absolute inset-0
              rounded-full
              border-4 border-t-indigo-500 border-r-transparent border-b-transparent border-l-transparent
            "
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1,
              ease: "linear",
            }}
          /
          >
        </div>

        {/* Text */}
        <p
          className="
            text-sm text-white/70 tracking-wide
          "
        >Loading...</p>
      </motion.div>
    </div>
  );
}
