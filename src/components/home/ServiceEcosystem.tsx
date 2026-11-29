import { Database, Globe, MessageSquare, Target } from "lucide-react";
import BentoCard from "../ui/BentoCard";
import Container from "../ui/Container";
import Section from "../ui/Section";

const ServiceEcosystem = () => (
  <Section className="bg-[#0a0a0a]">
    <Container>
      <div className="max-w-2xl mb-16">
        <h2 className="text-5xl font-bold text-white tracking-tight mb-4">
          A Complete Infrastructure <br />
          <span className="text-[#2962FF]">For Growth.</span>
        </h2>
        <p className="text-gray-400 text-lg">
          We don't sell services. We install a machine.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-auto md:h-150">
        {/* Card 1: Paid Acquisition */}
        <BentoCard className="flex flex-col justify-between group hover:bg-[#2962FF]/10">
          <div className="bg-[#2962FF]/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-[#2962FF]">
            <Target size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Paid Acquisition
            </h3>
            <p className="text-gray-400 leading-relaxed">
              We capture visuals highlighting your service and build a strategy
              to attract high-intent clients. Then we run laser-targeted
              campaigns on Google, Meta or others to drive traffic that
              converts.
            </p>
          </div>
          <div className="mt-8 h-32 bg-linear-to-t from-[#2962FF]/20 to-transparent rounded-xl border border-white/5 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#2962FF]/10 blur-xl"></div>
          </div>
        </BentoCard>

        <div className="grid grid-rows-2 gap-6">
          {/* Card 2: CRM */}
          <BentoCard className="flex flex-col justify-center group hover:bg-[#00E676]/10 hover:border-[#00E676]/30">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#00E676]/20 w-12 h-12 rounded-xl flex items-center justify-center text-[#00E676]">
                <Database size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">CRM & Automation</h3>
            </div>
            <p className="text-gray-400 text-sm">
              We capture tag and nurture every lead automatically to eliminate
              leakage and keep contacts moving from click to close. Our CRM
              syncs channels triggers personalized follow up and uses intent
              signals so you close more deals with minimal effort.
            </p>
          </BentoCard>

          <div className="grid grid-cols-2 gap-6">
            {/* Card 3: Content */}
            <BentoCard className="group hover:bg-purple-500/10 hover:border-purple-500/30">
              <div className="bg-purple-500/20 w-10 h-10 rounded-lg flex items-center justify-center text-purple-400 mb-4">
                <MessageSquare size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Strategy</h3>
              <p className="text-gray-500 text-xs">
                We analyze past performance and live data to craft messaging
                offers and funnels that convert. Strategy connects creative to
                metrics so campaigns learn faster and improve results over time.
              </p>
            </BentoCard>

            {/* Card 4: Social */}
            <BentoCard className="group hover:bg-orange-500/10 hover:border-orange-500/30">
              <div className="bg-orange-500/20 w-10 h-10 rounded-lg flex items-center justify-center text-orange-400 mb-4">
                <Globe size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Social</h3>
              <p className="text-gray-500 text-xs">
                We turn passive followers into active advocates with purpose
                driven content and paid amplification that increases engagement
                and drives qualified leads.
              </p>
            </BentoCard>
          </div>
        </div>
      </div>
    </Container>
  </Section>
);

export default ServiceEcosystem;
