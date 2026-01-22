import { CheckCircle2 } from "lucide-react";
import type { RadioCardProps } from "../../types";

export const RadioCard = ({
  selected,
  onClick,
  label,
  subLabel,
}: RadioCardProps) => (
  <button
    onClick={onClick}
    className={`w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
      selected
        ? "bg-[#2962FF]/10 border-[#2962FF]"
        : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
    }`}
  >
    <div>
      <div
        className={`font-bold text-lg mb-1 ${
          selected ? "text-white" : "text-gray-200"
        }`}
      >
        {label}
      </div>
      {subLabel && <div className="text-sm text-gray-500">{subLabel}</div>}
    </div>
    <div
      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
        selected ? "border-[#2962FF] bg-[#2962FF]" : "border-gray-600"
      }`}
    >
      {selected && <CheckCircle2 size={14} className="text-white" />}
    </div>
  </button>
);
