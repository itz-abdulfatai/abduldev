import { ArrowRight } from "lucide-react";
import type { ButtonProps } from "../../types";

const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {
  const baseStyle =
    "inline-flex items-center justify-center px-8 py-4  md:text-lg font-bold transition-all duration-300 rounded-xl group";
  const variants = {
    primary:
      "bg-[#2962FF] hover:bg-[#1E40AF] text-white shadow-[0_0_30px_-5px_rgba(41,98,255,0.5)] hover:shadow-[0_0_50px_-10px_rgba(41,98,255,0.7)] transform hover:-translate-y-1",
    secondary:
      "bg-white/5 border border-white/10 text-white hover:bg-white/10 backdrop-blur-md",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </button>
  );
};
export default Button;
