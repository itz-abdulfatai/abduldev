import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, Clock, ShieldCheck } from "lucide-react";
import type { StepCardProps, Particle } from "../types"; // Importing from your types file

// --- SUB-COMPONENTS ---

// const StatusBadge = ({ status }: { status: string }) => {
//   const styles = {
//     pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
//     processing:
//       "bg-[#2962FF]/10 text-[#2962FF] border-[#2962FF]/20 animate-pulse",
//     completed: "bg-[#00E676]/10 text-[#00E676] border-[#00E676]/20",
//   };

//   return (
//     <div
//       className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${
//         styles[status as keyof typeof styles] || styles.pending
//       }`}
//     >
//       {status}
//     </div>
//   );
// };

const StepCard: React.FC<StepCardProps> = ({
  stepNumber,
  title,
  description,
  status,
}) => (
  <div
    className={`flex gap-4 p-4 rounded-xl border transition-all ${
      status === "current"
        ? "bg-white/5 border-[#2962FF] shadow-[0_0_15px_-5px_rgba(41,98,255,0.3)]"
        : "bg-transparent border-transparent opacity-50"
    }`}
  >
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
        status === "completed"
          ? "bg-[#00E676] text-black"
          : status === "current"
          ? "bg-[#2962FF] text-white"
          : "bg-white/10 text-gray-500"
      }`}
    >
      {status === "completed" ? <CheckCircle2 size={16} /> : stepNumber}
    </div>
    <div>
      <h4
        className={`font-bold ${
          status === "current" ? "text-white" : "text-gray-400"
        }`}
      >
        {title}
      </h4>
      <p className="text-xs text-gray-500 leading-relaxed mt-1">
        {description}
      </p>
    </div>
  </div>
);

// --- MAIN PAGE ---

const BookingPage: React.FC = () => {
  const [particles] = useState<Particle[]>(() => {
    const particleCount = 50;
    return Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // vw
      y: Math.random() * 100, // vh
      size: Math.random() * 4 + 1,
      color: Math.random() > 0.5 ? "#2962FF" : "#00E676",
      duration: Math.random() * 2 + 1,
      delay: Math.random() * 0.5,
    }));
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden relative">
      {/* 1. Digital Confetti Animation */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: "100vh", opacity: [0, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeOut" }}
          className="absolute rounded-full pointer-events-none z-0"
          style={{
            left: `${p.x}vw`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-24 grid lg:grid-cols-2 gap-16 relative z-10">
        {/* LEFT COLUMN: Context & Value */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 text-[#00E676] bg-[#00E676]/10 px-4 py-2 rounded-full text-sm font-bold mb-8 border border-[#00E676]/20">
            <CheckCircle2 size={16} />
            Application Received
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6">
            You're in. <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-200 to-gray-500">
              Now, let's build.
            </span>
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed mb-12 max-w-md">
            Your data has been submitted to our secure engine. We are currently
            analyzing your traffic sources and conversion leaks.
          </p>

          {/* The "Process" Box */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-2 backdrop-blur-sm">
            <StepCard
              stepNumber="01"
              title="Audit Submission"
              description="Data received. System scan initiated."
              status="completed"
            />
            <div className="h-6 w-px bg-white/10 ml-8 my-1" />
            <StepCard
              stepNumber="02"
              title="Manual Review"
              description="Our strategists identify 3 growth levers (~24 hours)."
              status="processing"
            />
            <div className="h-6 w-px bg-white/10 ml-8 my-1" />
            <StepCard
              stepNumber="03"
              title="The Debrief Call"
              description="We present your custom Roadmap live via Zoom."
              status="current"
            />
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-gray-500">
            <ShieldCheck size={16} />
            <span>This session is 100% free. No pitch, just strategy.</span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: The Booking Embed */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Decorative Glow */}
          <div className="absolute -inset-1 bg-linear-to-r from-[#2962FF] to-[#00E676] rounded-3xl blur opacity-20" />

          <div className="bg-[#111] border border-white/10 rounded-3xl p-1 shadow-2xl relative overflow-hidden h-150 flex flex-col">
            {/* Mock Window Header */}
            <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-xs font-mono text-gray-500 flex items-center gap-2">
                <Clock size={12} />
                AVAILABLE TIMES
              </div>
            </div>

            {/* IFRAME CONTAINER */}
            <div className="flex-1 w-full bg-white overflow-hidden relative">
              {/* 
                  REPLACE THIS COMMENT BLOCK WITH YOUR EMBED CODE 
                  Example for Calendly:
                  <iframe 
                    src="https://calendly.com/YOUR_LINK/30min?hide_event_type_details=1&hide_gdpr_banner=1&background_color=111111&text_color=ffffff" 
                    width="100%" 
                    height="100%" 
                    frameBorder="0"
                  ></iframe>
               */}

              {/* Placeholder Visual for Development */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] text-center p-8">
                <Calendar className="w-16 h-16 text-[#2962FF] mb-6 opacity-50" />
                <h3 className="text-xl font-bold mb-2">
                  Schedule Your Debrief
                </h3>
                <p className="text-gray-500 text-sm mb-6 max-w-xs">
                  Please select a time for us to walk through your Revenue
                  Engine roadmap.
                </p>
                <button className="px-6 py-3 bg-[#2962FF] text-white font-bold rounded-lg hover:bg-[#1E40AF] transition-colors">
                  Click to Load Calendar
                </button>
                <p className="mt-8 text-[10px] text-gray-600 uppercase tracking-widest">
                  Powered by Cal.com
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingPage;
