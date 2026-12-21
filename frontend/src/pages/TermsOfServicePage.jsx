import React from 'react';
import LegalPageLayout from '../components/legal/LegalPageLayout';

function TermsSection({ title, children }) {
  return (
    <section className="space-y-2">
      <h2 className="text-[16px] sm:text-[17.5px] font-bold text-[#0F172A]">
        {title}
      </h2>
      <div className="space-y-1.5 text-[#334155]">{children}</div>
    </section>
  );
}

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      subtitle="Please read these Terms of Service carefully before using PreepX."
      lastUpdated="October 2026"
      introNote="These Terms of Service govern your access to and use of the PreepX platform, website, applications, features and related services."
    >
      <TermsSection title="1. Acceptance of Terms">
        <p>
          By creating a Sabka Doctor account, booking a consultation or appointment, uploading
          documents, making a payment, or otherwise using our website or app, you agree to these
          Terms of Service and our Privacy Policy.
        </p>
        <p>
          If you do not agree, please do not use the platform. Continued use after an update to
          these Terms means you accept the revised Terms, where the law allows.
        </p>
      </TermsSection>

      <TermsSection title="2. Eligibility">
        <p>
          You must be at least 18 years old, or use Sabka Doctor on behalf of a minor as their
          parent or legal guardian. You must provide accurate registration information and have the
          legal capacity to enter into a binding agreement.
        </p>
      </TermsSection>

      <TermsSection title="3. About Sabka Doctor">
        <p>
          Sabka Doctor is a technology platform that connects patients with verified doctors and
          clinics. It lets you book online video consultations and in-clinic appointments, receive
          digital prescriptions, and access follow-up support.
        </p>
        <p>
          Sabka Doctor is not a medical provider. Medical advice, diagnosis, and treatment are
          provided by the independent doctors and clinics you consult. We do not practise medicine.
        </p>
      </TermsSection>

      <TermsSection title="4. User Accounts">
        <p>
          Accurate information: you must provide complete and accurate details, including your name
          and mobile number, and keep them up to date.
          <br />
          Account security: you are responsible for keeping your login details and one-time
          passwords confidential. Do not share your account.
          <br />
          Responsibility: you are responsible for all activity on your account. Tell us immediately
          if you suspect unauthorised access.
          <br />
          Termination: we may suspend or close accounts that breach these Terms.
        </p>
      </TermsSection>

      <TermsSection title="5. Medical Consultations">
        <p>
          Emergencies: Sabka Doctor is not for emergencies. If you have a medical emergency, call
          your local emergency number or go to the nearest hospital immediately.
          <br />
          Doctor&apos;s judgement: doctors decide whether an online consultation is suitable. They
          may refer you to an in-person visit or another specialist.
          <br />
          Accurate information: you must give true and complete information about your symptoms,
          history, and medication. Incomplete information may affect the advice you receive.
          <br />
          No guarantee of outcome: we do not guarantee any particular diagnosis, treatment result,
          or health outcome.
          <br />
          Follow-up: free follow-up chat is available for [7] days after a consultation, for
          questions about the advice given. It is not a substitute for an emergency or a new
          consultation.
        </p>
      </TermsSection>

      <TermsSection title="6. Prescriptions and Medicines">
        <p>
          Digital prescriptions are issued by the consulting doctor. Follow the doctor&apos;s
          instructions, and do not change dosages without medical advice.
          <br />
          You are responsible for checking medicine details before taking them, including allergies
          and existing medication.
          <br />
          [Confirm the legal validity and pharmacy acceptance of digital prescriptions under
          applicable law before stating it here.]
        </p>
      </TermsSection>

      <TermsSection title="7. Booking, Payments, and Cancellations">
        <p>
          Fees: consultation fees are shown before you confirm. Fees may change, but the price shown
          at the time of booking applies to that booking.
          <br />
          Payment: payments are processed by our payment partners. [Specify accepted payment
          methods.]
          <br />
          Cancellations and refunds: governed by our Refund &amp; Cancellation Policy, [link], which
          is presented to you at the time of booking.
          <br />
          No-shows: if you do not attend a booked appointment or consultation, [state the policy].
          <br />
          Taxes: prices may be subject to applicable taxes, which will be shown at checkout.
        </p>
      </TermsSection>

      <TermsSection title="8. Clinic Appointments and Tokens">
        <p>
          A confirmed token or slot is only valid for the date, time, and branch shown in your
          booking.
          <br />
          Please arrive on time. Clinics may reschedule or cancel appointments in certain
          circumstances, in which case we will inform you and help you rebook or refund.
        </p>
      </TermsSection>

      <TermsSection title="9. Doctors and Clinics">
        <p>
          All doctors listed on Sabka Doctor are verified through [describe verification process],
          including registration with the relevant medical council.
          <br />
          Doctors and clinics are independent professionals. They are responsible for the care they
          provide, their advice, and any records they keep.
          <br />
          We do not guarantee the availability of any particular doctor, clinic, or slot.
        </p>
      </TermsSection>

      <TermsSection title="10. Uploaded Documents and User Content">
        <p>
          Ownership: you keep ownership of your documents, prescriptions, reports, and messages. You
          must have the right to share them.
          <br />
          Licence to us: you give us a limited licence to store, process, and share this content with
          the doctor you consult, so we can provide our services.
          <br />
          Prohibited content: do not upload anything that is unlawful, infringes others&apos;
          rights, contains malware, or impersonates another person.
        </p>
      </TermsSection>

      <TermsSection title="11. Intellectual Property">
        <p>
          Sabka Doctor and its logos, website design, software, original content, trademarks, and
          platform interfaces belong to us or our licensors.
          <br />
          You may use the platform for its intended purpose only. You may not copy, sell, scrape,
          modify, reverse engineer, or commercially exploit our intellectual property without
          written permission.
        </p>
      </TermsSection>

      <TermsSection title="12. Prohibited Activities">
        <p>You must not:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>break any applicable law or commit fraud</li>
          <li>impersonate another person or create fake accounts</li>
          <li>give false medical information to obtain care or medicines</li>
          <li>scrape the platform, use bots, or use unauthorised automation</li>
          <li>attempt unauthorised access, attack our systems, or upload malware</li>
          <li>harass or abuse doctors, staff, or other users</li>
          <li>misuse referral or promotional offers</li>
        </ul>
        <p className="pt-1">We may investigate and take action against anyone who breaks these rules.</p>
      </TermsSection>

      <TermsSection title="13. Third-Party Services">
        <p>
          We use third-party services such as payment providers, SMS and authentication providers,
          cloud hosting, and video infrastructure. They have their own terms and privacy policies.
          We are not responsible for their services beyond what the law requires.
        </p>
      </TermsSection>

      <TermsSection title="14. Privacy">
        <p>
          Your use of Sabka Doctor is also governed by our Privacy Policy, which explains how we
          collect, use, and protect your personal and health information.
        </p>
      </TermsSection>

      <TermsSection title="15. Platform Availability">
        <p>
          We aim to keep Sabka Doctor reliable, but we do not guarantee uninterrupted or error-free
          service. Features may be temporarily unavailable due to maintenance, technical issues, or
          circumstances beyond our control. Video consultations depend on your internet connection
          and device.
        </p>
      </TermsSection>

      <TermsSection title="16. Disclaimers">
        <p>
          Sabka Doctor is provided as is, subject to applicable law. We do not guarantee specific
          health outcomes. Doctor profiles, slot availability, and clinic information may change.
        </p>
      </TermsSection>

      <TermsSection title="17. Limitation of Liability">
        <p>
          To the maximum extent permitted by applicable Indian law, Sabka Doctor is not liable for
          indirect, incidental, special, or consequential damages, loss of profits, or loss of data
          arising from your use of or inability to use the platform. Nothing in these Terms excludes
          liability that cannot be excluded by law, including liability for our own negligence where
          the law does not allow it to be excluded.
        </p>
      </TermsSection>

      <TermsSection title="18. Indemnification">
        <p>
          To the extent permitted by law, you agree to indemnify Sabka Doctor against claims arising
          from your breach of these Terms, your unlawful use of the platform, or content you
          upload.
        </p>
      </TermsSection>

      <TermsSection title="19. Suspension and Termination">
        <p>
          We may suspend or end your access for breach of these Terms, fraud, abuse, security
          threats, unlawful activity, or payment issues. You may stop using the platform at any
          time. On termination, your access ends, and we will handle your account data in line with
          our Privacy Policy and any legal retention requirements.
        </p>
      </TermsSection>

      <TermsSection title="20. Changes to the Platform and Terms">
        <p>
          We may add, change, or discontinue features, and we may update these Terms. For material
          changes, we will give notice through the platform or by email. Continued use after the
          effective date may count as acceptance, where the law allows.
        </p>
      </TermsSection>

      <TermsSection title="21. Governing Law and Disputes">
        <p>
          These Terms are governed by the laws of India. [Specify the courts or dispute resolution
          route that applies.]
        </p>
      </TermsSection>

      <TermsSection title="22. Severability and Entire Agreement">
        <p>
          If any part of these Terms is unenforceable, the rest remains in force. These Terms,
          together with our Privacy Policy and any other referenced policies, form the full
          agreement between you and Sabka Doctor.
        </p>
      </TermsSection>

      <TermsSection title="23. Contact Us">
        <p>
          <span className="font-bold text-[#0F172A]">Legal and support email:</span>{' '}
          <a
            href="mailto:support@sabkadoctor.com"
            className="text-[#2393F5] hover:underline"
          >
            [support@sabkadoctor.com]
          </a>
          <br />
          <span className="font-bold text-[#0F172A]">Grievance officer:</span> [Name, contact
          details]
          <br />
          <span className="font-bold text-[#0F172A]">Registered address:</span> Bengaluru,
          Karnataka, India
        </p>
      </TermsSection>
    </LegalPageLayout>
  );
}
