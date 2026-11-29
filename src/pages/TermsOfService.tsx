import { LegalLayout } from "../components/LegalLayout";

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="October 24, 2024">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          1. Agreement to Terms
        </h2>
        <p>
          By accessing our website and using our "Free Audit" services, you
          agree to be bound by these Terms of Service. If you do not agree to
          these terms, please do not use our services.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          2. Services & Audits
        </h2>
        <p>
          Our "Growth Roadmap" and "Audit" are free, preliminary assessments
          based on the data you provide. We make no guarantees regarding
          specific revenue results. Business growth involves risk, and our
          projections are estimates based on industry benchmarks.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          3. Intellectual Property
        </h2>
        <p>
          The content, organization, graphics, design, compilation, and other
          matters related to the Site are protected under applicable copyrights
          and trademarks. You may not copy, redistribute, use or publish any
          such matters or any part of the Site without our direct permission.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          4. Limitation of Liability
        </h2>
        <p>
          In no event shall Revenue Engine, nor its directors, employees,
          partners, agents, suppliers, or affiliates, be liable for any
          indirect, incidental, special, consequential or punitive damages,
          including without limitation, loss of profits, data, use, goodwill, or
          other intangible losses.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the
          laws of the United States, without regard to its conflict of law
          provisions.
        </p>
      </section>
    </LegalLayout>
  );
}
