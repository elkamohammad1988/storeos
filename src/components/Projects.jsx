import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    { name: "AI SaaS", type: "premium" },
    { name: "Dashboard UI", type: "free" },
    { name: "3D Portfolio", type: "premium" },
  ];

  return (
    <section
      id="projects"
      className="
        px-4 md:px-20 py-20
      "
    >
      <h2
        className="
          mb-10
          text-2xl font-bold
        "
      >Projects</h2>

      <div
        className="
          grid grid-cols-1 md:grid-cols-3
          gap-6
        "
      >
        {projects.map((p, i) => (
          <motion
            .div
            key={i}
            whileHover={{ scale: 1.05, y: -5 }}
            className="
              p-5
              bg-white/5
              rounded-2xl border border-white/10
              backdrop-blur-lg
            "
          >
            <h3
              className="
                text-lg font-semibold
              "
            >{p.name}</h3>

            <span
              className="
                inline-block
                mt-2 px-2 py-1
                text-xs
                bg-white/10
                rounded-full
              "
            >
              {p.type}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
