import { LegalLayout } from "../components/LegalLayout";

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="October 24, 2024">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
        <p>
          Revenue Engine ("we", "our", or "us") respects your privacy and is
          committed to protecting your personal data. This privacy policy will
          inform you as to how we look after your personal data when you visit
          our website and tell you about your privacy rights and how the law
          protects you.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          2. The Data We Collect
        </h2>
        <p className="mb-4">
          We may collect, use, store and transfer different kinds of personal
          data about you which we have grouped together follows:
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-[#2962FF]">
          <li>
            <strong>Identity Data:</strong> Includes first name, last name, and
            title.
          </li>
          <li>
            <strong>Contact Data:</strong> Includes email address and telephone
            number.
          </li>
          <li>
            <strong>Business Data:</strong> Includes website URL, monthly
            revenue brackets, and business challenges (collected via our Audit
            forms).
          </li>
          <li>
            <strong>Technical Data:</strong> Includes internet protocol (IP)
            address, browser type and version, time zone setting and location.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          3. How We Use Your Data
        </h2>
        <p>
          We strictly use your data to generate the "Growth Roadmap" audits you
          request and to contact you regarding our services.
          <strong>We do not sell your data to third parties.</strong>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">
          4. Cookies & Retargeting
        </h2>
        <p>
          Our website uses cookies and similar tracking technologies (such as
          the Meta Pixel and Google Tag) to track the activity on our Service
          and hold certain information. We use this data to show you relevant
          advertisements on third-party platforms (like LinkedIn, Facebook, or
          Google) based on your interest in our services.
        </p>
        <p className="mt-4">
          You can instruct your browser to refuse all cookies or to indicate
          when a cookie is being sent.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at:
          <br />
          <span className="text-white">hello@revenueengine.com</span>
        </p>
      </section>
    </LegalLayout>
  );
}
