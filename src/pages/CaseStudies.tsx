import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Database,
  Target,
  Mail,
  Search,
  TrendingUp,
  Quote,
  CheckCircle2,
} from "lucide-react";
import type { CaseStudyData } from "../types";

// --- MOCK DATA (In a real app, fetch this by ID) ---
const MOCK_DATA: CaseStudyData = {
  id: "techstart-scaling",
  clientName: "TechStart SaaS",
  industry: "B2B Software",
  heroImage:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
  color: "#00E676", // Growth Green
  title: "From $10k to $50k MRR in 4 Months via Automated Nurture",
  summary:
    "How we repaired a leaking funnel and installed a 24/7 sales engine.",
  metrics: [
    {
      label: "Monthly Revenue",
      value: "$50k",
      trend: "up",
      percentage: "+400%",
    },
    { label: "Cost Per Lead", value: "$12", trend: "down", percentage: "-60%" },
    {
      label: "Sales Cycle",
      value: "14 Days",
      trend: "down",
      percentage: "-50%",
    },
  ],
  challenge:
    "TechStart had a great product but relied entirely on founder-led sales. They were running Facebook ads, but leads were 'ghosting' them because there was no follow-up system in place. They were burning cash on clicks that never converted.",
  solution:
    "We stopped the ads immediately. We built a 'Revenue Engine' foundation first: a HubSpot CRM integration, a 7-day email nurture sequence, and an automated SMS qualification bot. Only then did we turn the ads back on.",
  executionSteps: [
    {
      title: "Data Unification",
      description:
        "Connected FB Ads Manager to HubSpot to track revenue, not just leads.",
      iconName: "database",
    },
    {
      title: "Audience Refining",
      description:
        'Shifted targeting from "Interests" to "Lookalikes" based on high-LTV customers.',
      iconName: "target",
    },
    {
      title: "Nurture Sequences",
      description:
        "Wrote 7 value-based emails that educated prospects before they booked a call.",
      iconName: "mail",
    },
    {
      title: "Retargeting Loops",
      description:
        'Launched "Social Proof" ads that only showed to people who visited the pricing page.',
      iconName: "search",
    },
  ],
  testimonial: {
    quote:
      "We were stuck at $10k/mo for a year. The automation setup they built scaled us to $50k/mo in 4 months without hiring more sales staff.",
    author: "Sarah Jenkins",
    role: "CEO, TechStart",
  },
};

// --- HELPER COMPONENTS ---

const IconMap = {
  database: Database,
  target: Target,
  mail: Mail,
  search: Search,
};

const MetricCard = ({ label, value, percentage, trend, color }: any) => (
  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
    <div className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">
      {label}
    </div>
    <div className="flex items-end gap-3">
      <div className="text-4xl font-bold text-white">{value}</div>
      <div
        className={`text-sm font-bold mb-1 ${
          trend === "up" ? "text-[#00E676]" : "text-[#00E676]"
        }`}
      >
        {percentage}
      </div>
    </div>
  </div>
);

const ExecutionCard = ({ step, index }: { step: any; index: number }) => {
  const Icon = IconMap[step.iconName as keyof typeof IconMap] || Database;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex gap-6 items-start"
    >
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-[#2962FF]/10 text-[#2962FF] flex items-center justify-center border border-[#2962FF]/20 shrink-0">
          <Icon size={24} />
        </div>
        {/* Vertical Line */}
        <div className="w-px h-full bg-white/10 my-4 min-h-12"></div>
      </div>
      <div>
        <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
        <p className="text-gray-400 leading-relaxed">{step.description}</p>
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE ---

export default function CaseStudy() {
  const { slug } = useParams();
  const navigate = useNavigate();

  // In real app: Fetch data based on slug.
  const data = MOCK_DATA;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#2962FF] selection:text-white">
      {/* NAVIGATION HEADER */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 bg-linear-to-b from-[#0a0a0a] to-transparent">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
        >
          <ArrowLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Results
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex items-center gap-3 text-[#2962FF] font-bold tracking-widest uppercase text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#2962FF]"></span>
            {data.industry}
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight mb-8">
            {data.title}
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
            {data.summary}
          </p>
        </div>

        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-150 h-150 bg-[#2962FF]/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      </header>

      {/* KEY METRICS GRID */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.metrics.map((metric, idx) => (
            <MetricCard key={idx} {...metric} />
          ))}
        </div>
      </section>

      {/* THE DEEP DIVE CONTENT */}
      <section className="px-6 py-20 bg-[#111] border-y border-white/5">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* LEFT: Context */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-red-500">
                  <TrendingUp className="rotate-180" />
                </span>
                The Challenge
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-red-500/20 pl-6">
                {data.challenge}
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-[#00E676]">
                  <CheckCircle2 />
                </span>
                The Solution
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-[#00E676]/20 pl-6">
                {data.solution}
              </p>
            </div>
          </div>

          {/* RIGHT: Visual "Engine" Breakdown */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">
              Execution Timeline
            </h3>
            <div className="space-y-2">
              {data.executionSteps.map((step, idx) => (
                <ExecutionCard key={idx} step={step} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL & CHART */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          {/* Big Quote */}
          <div className="text-center mb-16">
            <Quote className="w-12 h-12 text-[#2962FF] mx-auto mb-6 opacity-50" />
            <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
              "{data.testimonial.quote}"
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                {/* Placeholder Avatar */}
                <div className="w-full h-full bg-linear-to-br from-gray-600 to-gray-800"></div>
              </div>
              <div className="text-left">
                <div className="text-white font-bold">
                  {data.testimonial.author}
                </div>
                <div className="text-[#2962FF] text-sm">
                  {data.testimonial.role}
                </div>
              </div>
            </div>
          </div>

          {/* Simple Visualization of Growth */}
          <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="flex justify-between items-end h-50 gap-4">
              {[20, 35, 45, 60, 85, 100].map((height, i) => (
                <div
                  key={i}
                  className="w-full flex flex-col justify-end gap-2 group"
                >
                  <div className="text-center text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {i === 5 ? "$50k" : ""}
                  </div>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`w-full rounded-t-lg ${
                      i === 5 ? "bg-[#00E676]" : "bg-[#2962FF]/30"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-4 font-mono uppercase">
              <span>Month 1</span>
              <span>Month 2</span>
              <span>Month 3</span>
              <span>Month 4 (Result)</span>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY CTA */}
      <section className="py-24 px-6 text-center bg-linear-to-b from-[#0a0a0a] to-[#111]">
        <h2 className="text-4xl font-bold mb-8">
          Ready to replicate these results?
        </h2>
        <button
          onClick={() => navigate("../audit")}
          className="inline-flex items-center justify-center px-8 py-4 bg-[#2962FF] hover:bg-[#1E40AF] text-white text-lg font-bold rounded-xl transition-all shadow-[0_0_30px_-5px_rgba(41,98,255,0.5)] group"
        >
          Get Your Growth Roadmap
          <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </section>
    </div>
  );
}
