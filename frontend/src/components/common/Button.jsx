
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Button({
  children,
  to = "/register",
  variant = "primary",
  icon = true,
  className = "",
}) {
  const styles = {
    primary:
      "bg-[#171717] text-white hover:bg-[#333333]",
    secondary:
      "bg-white text-[#171717] border border-[#E5E5E0] hover:bg-[#F5F5F2]",
    outline:
      "border border-[#D8D8D1] text-[#171717] hover:bg-[#ECECE7]",
  };

  return (
    <Link
      to={to}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg px-5 py-3
        text-sm font-semibold
        transition-colors duration-200
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[#76967D]
        focus-visible:ring-offset-2
        ${styles[variant]}
        ${className}
      `}
    >
      {children}

      {icon && <ArrowUpRight size={16} />}
    </Link>
  );
}
