export default function PasswordStrength({ password }) {
  const getStrength = () => {
    if (password.length > 10) return "strong";
    if (password.length > 6) return "medium";
    if (password.length > 0) return "weak";
    return "";
  };

  const level = getStrength();

  const colors = {
    weak: "bg-red-500",
    medium: "bg-yellow-500",
    strong: "bg-green-500",
  };

  return (
    <div
      className="
        w-full h-2
        mt-2
        bg-white/10
        rounded
      "
    >
      <div
        className={`h-full rounded transition-all ${colors[level] || ""}`}
        style={{
          width:
            level === "weak"
              ? "30%"
              : level === "medium"
                ? "60%"
                : level === "strong"
                  ? "100%"
                  : "0%",
        }}
      />
    </div>
  );
}
