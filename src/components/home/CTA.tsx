import { ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import Section from "../ui/Section";
import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";

const CTA = () => {
  const navigate = useNavigate();
  return (
    <Section className="bg-linear-to-b from-[#0a0a0a] to-[#111]">
      <Container className="max-w-3xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          One Strategy. One Partner. <br />
          <span className="text-gray-500">Zero Guesswork.</span>
        </h2>

        {/* Risk Reversal Box */}
        <div className="bg-[#2962FF]/10 border border-[#2962FF] p-6 rounded-xl mb-12 inline-block">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ShieldCheck className="text-[#2962FF]" />
            <h4 className="text-[#2962FF] font-bold uppercase tracking-wider">
              The "Power Move" Guarantee
            </h4>
          </div>
          <p className="text-gray-300">
            If we don't identify at least 3 actionable growth opportunities in
            our free audit, <br className="hidden md:block" />
            <span className="text-white font-bold decoration-wavy underline decoration-[#2962FF]">
              we will pay you $100 for your time.
            </span>
          </p>
        </div>

        {/* Mock Multi-step Form */}
        <div className="bg-white/5 border border-white/10 p-2 rounded-2xl flex flex-col md:flex-row gap-2 backdrop-blur-md">
          <input
            type="text"
            placeholder="Enter your Website URL..."
            className="bg-transparent text-white px-6 py-4 w-full outline-none placeholder:text-gray-600"
          />
          <Button
            onClick={() => navigate("audit")}
            className="md:w-auto w-full whitespace-nowrap"
          >
            Analyze My Site
          </Button>
        </div>
        <p className="mt-6 text-gray-500 text-sm">
          Join 20+ businesses. 100% Free Audit.
        </p>
      </Container>
    </Section>
  );
};

export default CTA;
