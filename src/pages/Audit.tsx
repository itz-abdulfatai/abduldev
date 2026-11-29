import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowRight, Globe, BarChart3, AlertCircle, Lock } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AuditFormData } from "../types";
import { InputField } from "../components/ui/InputField";
import { RadioCard } from "../components/ui/RadioCard";

export default function AuditPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const [formData, setFormData] = useState<AuditFormData>({
    url: "",
    revenue: "",
    challenge: "",
    name: "",
    email: "",
  });

  // Handle Input Changes
  // We use keyof AuditFormData to ensure we only update valid fields
  const updateData = (field: keyof AuditFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle Submission & "Fake" Analysis
  const handleSubmit = async () => {
    setIsAnalyzing(true);

    // Simulate API call / "AI Analysis" time
    setTimeout(() => {
      navigate("../schedule");
    }, 2500);
  };

  // Animation Variants
  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-[#2962FF] to-[#00E676]" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#2962FF]/10 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#00E676]/5 rounded-full blur-[100px]" />

      <div className="max-w-xl w-full relative z-10">
        {/* Progress Bar */}
        {!isAnalyzing && (
          <div className="mb-12">
            <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
              <span>System Audit</span>
              <span>Step {step} of 4</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#2962FF]"
                initial={{ width: 0 }}
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )}

        {/* Content Container */}
        <AnimatePresence mode="wait">
          {/* STEP 1: WEBSITE */}
          {step === 1 && !isAnalyzing && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-[#2962FF] mb-4">
                  <Globe size={32} />
                </div>
                <h1 className="text-4xl font-bold text-white">
                  Let's start with your engine.
                </h1>
                <p className="text-gray-400 text-lg">
                  Enter your website URL so we can run a preliminary scan of
                  your pixel setup and tracking.
                </p>
              </div>

              <InputField
                icon={Globe}
                placeholder="ex: www.yourcompany.com"
                value={formData.url}
                onChange={(e) => updateData("url", e.target.value)}
              />

              <button
                onClick={() => formData.url && setStep(2)}
                disabled={!formData.url}
                className="w-full bg-[#2962FF] text-white font-bold py-4 rounded-xl hover:bg-[#1E40AF] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                Next Step
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </motion.div>
          )}

          {/* STEP 2: REVENUE */}
          {step === 2 && !isAnalyzing && (
            <motion.div
              key="step2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-white">
                  What is your current monthly revenue?
                </h1>
                <p className="text-gray-400">
                  This helps us design a roadmap that fits your scale.
                </p>
              </div>

              <div className="space-y-3">
                <RadioCard
                  label="Under $10k / mo"
                  subLabel="Looking for first traction"
                  selected={formData.revenue === "low"}
                  onClick={() => updateData("revenue", "low")}
                />
                <RadioCard
                  label="$10k - $50k / mo"
                  subLabel="Ready to scale operations"
                  selected={formData.revenue === "mid"}
                  onClick={() => updateData("revenue", "mid")}
                />
                <RadioCard
                  label="$50k+ / mo"
                  subLabel="Optimizing for dominance"
                  selected={formData.revenue === "high"}
                  onClick={() => updateData("revenue", "high")}
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="text-gray-500 font-semibold px-4 hover:text-white"
                >
                  Back
                </button>
                <button
                  onClick={() => formData.revenue && setStep(3)}
                  disabled={!formData.revenue}
                  className="flex-1 bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: CHALLENGE */}
          {step === 3 && !isAnalyzing && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold text-white">
                  What is your biggest bottleneck?
                </h1>
                <p className="text-gray-400">
                  Where is the engine currently stalling?
                </p>
              </div>

              <div className="space-y-3">
                <RadioCard
                  label="Lead Quality"
                  subLabel="Lots of leads, but nobody buys."
                  selected={formData.challenge === "quality"}
                  onClick={() => updateData("challenge", "quality")}
                />
                <RadioCard
                  label="High Ad Costs (CPA)"
                  subLabel="Spending too much to acquire a customer."
                  selected={formData.challenge === "cpa"}
                  onClick={() => updateData("challenge", "cpa")}
                />
                <RadioCard
                  label="Unpredictability"
                  subLabel="Some months are good, some are zero."
                  selected={formData.challenge === "stability"}
                  onClick={() => updateData("challenge", "stability")}
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="text-gray-500 font-semibold px-4 hover:text-white"
                >
                  Back
                </button>
                <button
                  onClick={() => formData.challenge && setStep(4)}
                  disabled={!formData.challenge}
                  className="flex-1 bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: DETAILS */}
          {step === 4 && !isAnalyzing && (
            <motion.div
              key="step4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#00E676]/10 text-[#00E676] mb-4">
                  <Lock size={32} />
                </div>
                <h1 className="text-3xl font-bold text-white">
                  Where should we send the roadmap?
                </h1>
                <p className="text-gray-400">
                  We've identified 3 potential optimizations for{" "}
                  {formData.url || "your site"}.
                </p>
              </div>

              <div className="space-y-4">
                <InputField
                  icon={AlertCircle}
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => updateData("name", e.target.value)}
                />
                <InputField
                  icon={ArrowRight}
                  type="email"
                  placeholder="Business Email"
                  value={formData.email}
                  onChange={(e) => updateData("email", e.target.value)}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!formData.email || !formData.name}
                className="w-full bg-[#2962FF] text-white font-bold py-4 rounded-xl hover:bg-[#1E40AF] transition-all disabled:opacity-50 shadow-[0_0_30px_-5px_rgba(41,98,255,0.5)]"
              >
                Analyze My Data
              </button>

              <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                <Lock size={12} /> Your data is secure and will never be shared.
              </p>
            </motion.div>
          )}

          {/* LOADING STATE */}
          {isAnalyzing && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 py-12"
            >
              <div className="relative inline-block">
                <div className="w-24 h-24 border-4 border-white/10 border-t-[#2962FF] rounded-full animate-spin" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <BarChart3 className="text-white" size={32} />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white animate-pulse">
                  Analyzing Ecosystem...
                </h2>
                <p className="text-gray-400">
                  Scanning {formData.url} for tracking gaps
                </p>
              </div>

              {/* Console Log Animation Effect */}
              <div className="bg-black/50 border border-white/10 rounded-lg p-4 font-mono text-xs text-left max-w-xs mx-auto space-y-1 text-[#00E676]">
                <p>Connecting to ad library...</p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {" "}
                  Pixel data not found.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  {" "}
                  CRM integration: Pending.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8 }}
                >
                  {" "}
                  Generating report...
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
