import type { SectionProps } from "../../types";

const Section = ({ children, className = "" }: SectionProps) => (
  <section
    className={`w-full px-6 py-16 md:py-24 relative overflow-hidden ${className}`}
  >
    {children}
  </section>
);

export default Section;
