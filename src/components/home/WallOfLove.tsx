import Container from "../ui/Container";
import Section from "../ui/Section";
import TestimonialCard from "./TestimonialCard";

const WallOfLove = () => (
  <Section className="bg-[#0a0a0a]">
    <Container>
      <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
        Results That Speak For Themselves.
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        <TestimonialCard
          quote="We were stuck at $10k/mo. The automation setup they built scaled us to $50k/mo in 4 months without hiring more staff."
          result="5x Growth"
          author="CEO, TechStart"
        />
        <TestimonialCard
          quote="Achieved a 23.26x ROAS for our local manufacturing business. The ad strategy is absolute precision."
          result="23x ROAS"
          author="Director, BuildCo"
        />
        <TestimonialCard
          quote="They helped Jose Silva increase revenue by 70% in less than 3 months. The dashboard visibility is a game changer."
          result="+70% Rev"
          author="Manager, Silva Clinic"
        />
      </div>
    </Container>
  </Section>
);

export default WallOfLove;
