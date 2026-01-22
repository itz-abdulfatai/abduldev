import { BarChart3, Users } from "lucide-react";
import Container from "../ui/Container";
import Section from "../ui/Section";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const Hero = () => (
  <Section className="min-h-screen flex items-center pt-32 bg-[#0a0a0a]">
    {/* Abstract Background Glow */}
    <div className="absolute top-0 right-0 w-200 h-200 bg-[#2962FF]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

    <Container className="grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-gray-400 text-sm font-bold tracking-[0.2em] mb-6 uppercase">
          Systematized Growth Infrastructure
        </p>
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight mb-8">
          We Don't Just <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-500 to-white">
            "Do Marketing."
          </span>
          <br />
          <span className="text-[#2962FF]">We Build Engines.</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-lg leading-relaxed mb-10">
          Stop relying on scattered freelancers. We unify CRM Setup, Paid Ads,
          and Content Strategy into a single, predictable ecosystem that scales.
        </p>

        <div className="flex flex-col items-start gap-4">
          <Button>GET MY FREE GROWTH ROADMAP</Button>
          <p className="text-xs text-gray-500 italic pl-2">
            * Guaranteed analysis in 4 hours. No commitment.
          </p>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-sm text-gray-500 mb-4">
            Trusted by 300+ companies to drive revenue
          </p>
          <div className="flex gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Logo Placeholders */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-8 w-24 bg-white/20 rounded-md animate-pulse"
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Abstract 3D Machine Visual */}
      <div className="relative h-150 w-full hidden lg:flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-125 h-125 border border-white/5 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-100 h-100 border-2 border-dashed border-[#2962FF]/30 rounded-full"
        />
        <div className="relative z-10 grid grid-cols-2 gap-4 p-6 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl">
          <div className="p-4 bg-white/5 rounded-xl">
            <BarChart3 className="text-[#2962FF] w-8 h-8 mb-2" />
            <div className="text-2xl font-bold text-white">+324%</div>
            <div className="text-xs text-gray-400">Revenue Velocity</div>
          </div>
          <div className="p-4 bg-white/5 rounded-xl">
            <Users className="text-[#00E676] w-8 h-8 mb-2" />
            <div className="text-2xl font-bold text-white">12.5k</div>
            <div className="text-xs text-gray-400">Active Leads</div>
          </div>
        </div>
      </div>
    </Container>
  </Section>
);

export default Hero;
