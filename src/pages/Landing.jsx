import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const features = [
  { icon: "🛒", title: "Product Management", desc: "Add, edit, and organize your store products in real-time." },
  { icon: "📦", title: "Order Tracking", desc: "Monitor every order from pending to delivered." },
  { icon: "📊", title: "Sales Analytics", desc: "Visual stats to help you make smarter decisions." },
  { icon: "🔐", title: "Role-based Access", desc: "Admin and user roles with fine-grained permissions." },
  { icon: "⚡", title: "Real-time Updates", desc: "Powered by Firebase — changes reflect instantly." },
  { icon: "📱", title: "Fully Responsive", desc: "Works perfectly on desktop, tablet, and mobile." },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["Up to 10 products", "50 orders/month", "Basic analytics"],
    cta: "Get Started",
    link: "/register",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    features: ["Unlimited products", "Unlimited orders", "Advanced analytics", "Priority support"],
    cta: "Start Free Trial",
    link: "/register",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    features: ["Everything in Pro", "Custom integrations", "Dedicated manager", "SLA guarantee"],
    cta: "Contact Us",
    link: "/register",
    highlight: false,
  },
];

export default function Landing() {
  return (
    <div
      className="
        min-h-screen
        text-white
        bg-black
      "
    >

      {/* NAVBAR */}
      <nav
        className="
          flex items-center justify-between
          px-6 md:px-16 py-5
          border-b border-white/10
        "
      >
        <span
          className="
            text-xl font-bold tracking-tight
          "
        >
          Store<span
            className="
              text-indigo-400
            "
          >OS</span>
        </span>
        <div
          className="
            flex
            gap-3
          "
        >
          <Link
            to="/login"
            className="
              px-4 py-2
              text-sm text-white/70 hover:text-white
              transition
            "
          >
            Login
          </Link>
          <Link
            to="/register"
            className="
              px-4 py-2
              text-sm
              bg-indigo-500 hover:bg-indigo-600
              rounded-lg
              transition
            "
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="
          flex flex-col items-center justify-center
          px-6 pt-8 pb-16
          text-center
        "
      >
        <MotionDiv
          {...fadeUp(0)}
          className="
            inline-block
            mb-4 px-4 py-1
            text-xs text-indigo-400 font-medium tracking-widest uppercase
            bg-indigo-500/10
            border border-indigo-500/20 rounded-full
          "
        >
          E-commerce Dashboard
        </MotionDiv>

        <MotionH1
          {...fadeUp(0.1)}
          className="
            max-w-4xl
            text-4xl md:text-7xl font-bold leading-tight
          "
        >
          Run your store{" "}
          <span
            className="
              text-indigo-400
            "
          >smarter</span>,<br />
          not harder.
        </MotionH1>

        <MotionP
          {...fadeUp(0.2)}
          className="
            max-w-xl
            mt-6
            text-lg text-white/50
          "
        >
          StoreOS gives you everything to manage products, track orders,
          and grow your e-commerce business — all in one place.
        </MotionP>

        <MotionDiv
          {...fadeUp(0.3)}
          className="
            flex flex-wrap justify-center
            mt-10
            gap-4
          "
        >
          <Link
            to="/register"
            className="
              px-8 py-3
              text-sm font-semibold
              bg-indigo-500 hover:bg-indigo-600
              rounded-xl
              transition
            "
          >
            Start for free →
          </Link>
          <Link
            to="/login"
            className="
              px-8 py-3
              text-sm font-semibold
              bg-white/5 hover:bg-white/10
              border border-white/10 rounded-xl
              transition
            "
          >
            Sign in
          </Link>
        </MotionDiv>
      </section>

      {/* FEATURES */}
      <section
        className="
          px-6 md:px-16 py-20
          border-t border-white/10
        "
      >
        <div
          className="
            mb-14
            text-center
          "
        >
          <p
            className="
              mb-3
              text-xs text-indigo-400 uppercase tracking-widest
            "
          >Features</p>
          <h2
            className="
              text-3xl md:text-5xl font-bold
            "
          >Everything you need</h2>
        </div>

        <div
          className="
            grid grid-cols-1 md:grid-cols-3
            max-w-5xl
            mx-auto
            gap-4
          "
        >
          {features.map((f, i) => (
            <MotionDiv
              key={f.title}
              {...fadeUp(i * 0.08)}
              className="
                p-6
                bg-white/5 hover:bg-white/[0.08]
                border border-white/10 rounded-2xl
                transition
              "
            >
              <div
                className="
                  mb-4
                  text-3xl
                "
              >{f.icon}</div>
              <h3
                className="
                  mb-2
                  font-semibold text-lg
                "
              >{f.title}</h3>
              <p
                className="
                  text-sm text-white/50 leading-relaxed
                "
              >{f.desc}</p>
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section
        className="
          px-6 md:px-16 py-20
          border-t border-white/10
        "
      >
        <div
          className="
            mb-14
            text-center
          "
        >
          <p
            className="
              mb-3
              text-xs text-indigo-400 uppercase tracking-widest
            "
          >Pricing</p>
          <h2
            className="
              text-3xl md:text-5xl font-bold
            "
          >Simple, transparent pricing</h2>
        </div>

        <div
          className="
            grid grid-cols-1 md:grid-cols-3
            max-w-5xl
            mx-auto
            gap-4
          "
        >
          {plans.map((plan, i) => (
            <MotionDiv
              key={plan.name}
              {...fadeUp(i * 0.1)}
              className={`relative p-8 rounded-2xl border flex flex-col gap-6 ${plan.highlight
                  ? "bg-indigo-500/10 border-indigo-500/40"
                  : "bg-white/5 border-white/10"
                }`}
            >
              {plan.highlight && (
                <span
                  className="
                    absolute left-1/2
                    px-4 py-1
                    text-xs font-semibold tracking-wide
                    bg-indigo-500
                    rounded-full
                    -top-3 -translate-x-1/2
                  "
                >
                  Most Popular
                </span>
              )}

              <div>
                <p
                  className="
                    mb-1
                    text-sm text-white/50
                  "
                >{plan.name}</p>
                <p
                  className="
                    text-4xl font-bold
                  "
                >
                  {plan.price}
                  <span
                    className="
                      ml-1
                      text-sm text-white/40 font-normal
                    "
                  >{plan.period}</span>
                </p>
              </div>

              <ul
                className="
                  flex flex-col
                  text-sm text-white/60
                  gap-3
                "
              >
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="
                      flex items-center
                      gap-2
                    "
                  >
                    <span
                      className="
                        text-indigo-400
                      "
                    >✓</span> {feat}
                  </li>
                ))}
              </ul>

              <Link
                to={plan.link}
                className={`mt-auto text-center py-3 rounded-xl text-sm font-semibold transition ${plan.highlight
                    ? "bg-indigo-500 hover:bg-indigo-600"
                    : "bg-white/5 hover:bg-white/10 border border-white/10"
                  }`}
              >
                {plan.cta}
              </Link>
            </MotionDiv>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="
          flex flex-col md:flex-row items-center justify-between
          px-6 md:px-16 py-8
          text-sm text-white/30
          border-t border-white/10
          gap-4
        "
      >
        <span>Store<span
          className="
            text-indigo-400
          "
        >OS</span></span>
        <span>© {new Date().getFullYear()} StoreOS. All rights reserved.</span>
      </footer>

    </div>
  );
}