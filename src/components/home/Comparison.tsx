import { Check, X, Zap } from "lucide-react";
import BentoCard from "../ui/BentoCard";
import Container from "../ui/Container";
import Section from "../ui/Section";

const Comparison = () => (
  <Section className="bg-[#0f0f0f]">
    <Container>
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          The "Agency" Trap vs. Our Engine
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* The Old Way */}
        <BentoCard className="border-red-500/20 bg-red-500/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <X className="w-48 h-48 text-red-500" />
          </div>
          <h3 className="text-2xl font-bold text-red-400 mb-8 flex items-center gap-3">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <X size={20} />
            </div>
            The Old Way
          </h3>
          <ul className="space-y-6">
            {[
              "Disconnected Services (Ads don't talk to CRM)",
              "Vanity Metrics (Likes/Followers over Cash)",
              "Manual Follow-ups (Leads go cold instantly)",
              "Guesswork Strategy (Throwing mud at the wall)",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-400">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                {item}
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* Our Way */}
        <BentoCard className="border-[#00E676]/30 bg-[#00E676]/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="w-48 h-48 text-[#00E676]" />
          </div>
          <h3 className="text-2xl font-bold text-[#00E676] mb-8 flex items-center gap-3">
            <div className="p-2 bg-[#00E676]/10 rounded-lg">
              <Check size={20} />
            </div>
            The Revenue Engine
          </h3>
          <ul className="space-y-6">
            {[
              "Unified Data (Ads feed your CRM automatically)",
              "Financial Metrics (Revenue, ROAS, LTV)",
              "Automated Nurture (Leads close 24/7/365)",
              "Scientific Testing (Data-backed decisions)",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-white">
                <div className="bg-[#00E676] rounded-full p-0.5 mt-1">
                  <Check className="w-3 h-3 text-black" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>
    </Container>
  </Section>
);

export default Comparison;
