const Section = ({ children, className = "" }) => (
  <section
    className={`w-full px-6 py-24 md:py-32 relative overflow-hidden ${className}`}
  >
    {children}
  </section>
);

export default Section;
