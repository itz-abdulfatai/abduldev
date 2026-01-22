import type { InputFieldProps } from "../../types";

export const InputField = ({
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
}: InputFieldProps) => (
  <div className="relative group">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#2962FF] transition-colors">
      <Icon size={20} />
    </div>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#2962FF] focus:bg-white/10 transition-all text-lg"
      autoFocus
    />
  </div>
);
