import type { TestimonialCardProps } from "../../types";

const TestimonialCard = ({ quote, result, author }: TestimonialCardProps) => (
  <div className="bg-neutral-900 border border-white/5 rounded-2xl p-8 hover:border-[#2962FF]/50 transition-all cursor-default">
    <div className="text-[#2962FF] text-4xl font-serif mb-4">"</div>
    <p className="text-white text-lg font-medium mb-6 relative z-10">{quote}</p>
    <div className="w-full h-px bg-white/10 mb-4"></div>
    <div className="flex justify-between items-end">
      <div>
        <p className="text-gray-400 text-sm">{author}</p>
      </div>
      <div className="text-right">
        <span className="block text-2xl font-bold text-[#00E676]">
          {result}
        </span>
        <span className="text-[10px] uppercase text-gray-500 tracking-wider">
          Impact
        </span>
      </div>
    </div>
  </div>
);

export default TestimonialCard;
