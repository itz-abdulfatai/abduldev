import Container from "../ui/Container";
import Section from "../ui/Section";

const Stats = () => (
  <Section className="bg-black py-12 border-y border-white/10">
    <Container className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
      <div>
        <h3 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-linear-to-b from-white to-gray-600">
          3x
        </h3>
        <p className="text-[#2962FF] font-bold uppercase tracking-widest mt-2">
          Sales Increase
        </p>
      </div>
      <div>
        <h3 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-linear-to-b from-white to-gray-600">
          $22M+
        </h3>
        <p className="text-[#2962FF] font-bold uppercase tracking-widest mt-2">
          Revenue Generated
        </p>
      </div>
      <div>
        <h3 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-linear-to-b from-white to-gray-600">
          300%
        </h3>
        <p className="text-[#2962FF] font-bold uppercase tracking-widest mt-2">
          ROI in 90 Days
        </p>
      </div>
    </Container>
  </Section>
);

export default Stats;
