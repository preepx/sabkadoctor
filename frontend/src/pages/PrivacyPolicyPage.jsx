import React from 'react';
import LegalPageLayout from '../components/legal/LegalPageLayout';

function PolicySection({ title, children }) {
  return (
    <section className="space-y-2.5">
      <h2 className="text-[16px] sm:text-[17.5px] font-bold text-[#0F172A]">
        {title}
      </h2>
      <div className="space-y-2 text-[#334155]">{children}</div>
    </section>
  );
}

function SubSection({ title, children }) {
  return (
    <div className="space-y-1.5 pt-1">
      <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0F172A]">
        {title}
      </h3>
      <div className="space-y-1.5 text-[#334155]">{children}</div>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="Your privacy matters to us. This Privacy Policy explains how PreepX collects, uses, stores and protects your information when you use our platform and services."
      lastUpdated="October 2026"
      introNote="By accessing or using PreepX, you acknowledge that you have read and understood this Privacy Policy."
    >
      <PolicySection title="Introduction">
        <p>
          Sabka Doctor is a digital healthcare platform that lets patients book online video
          consultations and in-clinic appointments with verified doctors, receive digital
          prescriptions, and access follow-up support.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, share, and protect personal information
          when you:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>visit the Sabka Doctor website or app</li>
          <li>create an account or log in with your mobile number</li>
          <li>book a video consultation or clinic appointment</li>
          <li>upload prescriptions, reports, or other documents</li>
          <li>consult a doctor or use follow-up chat</li>
          <li>make a payment</li>
          <li>contact our support team</li>
        </ul>
        <p>
          By using Sabka Doctor, you agree to the practices described here. Because this policy
          covers health information, we ask you to read it carefully.
        </p>
      </PolicySection>

      <PolicySection title="Information We Collect">
        <SubSection title="A. Account and identity information">
          <ul className="list-disc pl-5 space-y-1">
            <li>Full name</li>
            <li>Mobile number (used for login and one-time passwords)</li>
            <li>Email address, if provided</li>
            <li>Age and gender</li>
            <li>Profile details you choose to add</li>
          </ul>
        </SubSection>

        <SubSection title="B. Health information">
          <p>
            Because you use Sabka Doctor to seek medical advice, we process health information,
            which is treated as sensitive personal data:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Symptoms, concerns, and the description you write when booking</li>
            <li>Medical history you share during a consultation or in your profile</li>
            <li>Prescriptions issued by doctors</li>
            <li>Reports, scans, or other documents you upload</li>
            <li>Consultation notes and follow-up messages</li>
            <li>Allergies or current medications, if you provide them</li>
          </ul>
        </SubSection>

        <SubSection title="C. Consultation and booking information">
          <ul className="list-disc pl-5 space-y-1">
            <li>Doctor selected, date, time, and clinic branch</li>
            <li>Consultation type (video or in-clinic)</li>
            <li>Booking status, token numbers, and attendance</li>
            <li>Follow-up chat messages with your doctor</li>
          </ul>
        </SubSection>

        <SubSection title="D. Payment information">
          <ul className="list-disc pl-5 space-y-1">
            <li>Transaction details, amount, and payment status</li>
            <li>Payment method type and reference numbers</li>
            <li>
              Card details are processed by our payment partners. Sabka Doctor does not store full
              card numbers.
            </li>
          </ul>
        </SubSection>

        <SubSection title="E. Technical and usage information">
          <ul className="list-disc pl-5 space-y-1">
            <li>IP address, browser type, and device type</li>
            <li>Operating system and app version</li>
            <li>Pages visited and features used</li>
            <li>Date and time of activity</li>
            <li>Error logs and performance data</li>
          </ul>
        </SubSection>

        <SubSection title="F. Information from doctors and clinics">
          <ul className="list-disc pl-5 space-y-1">
            <li>Consultation outcomes and prescriptions created by doctors</li>
            <li>Clinic branch information for in-clinic visits</li>
          </ul>
        </SubSection>
      </PolicySection>

      <PolicySection title="How We Use Your Information">
        <p>We use your information to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>create and manage your account</li>
          <li>connect you with doctors and book your appointments or consultations</li>
          <li>send one-time passwords, booking confirmations, and reminders</li>
          <li>provide digital prescriptions and follow-up support</li>
          <li>process payments and issue receipts</li>
          <li>provide customer support</li>
          <li>keep our platform secure and prevent fraud or misuse</li>
          <li>troubleshoot technical problems and improve our services</li>
          <li>comply with legal and regulatory obligations</li>
        </ul>
        <p>We do not use your health information for advertising.</p>
      </PolicySection>

      <PolicySection title="Sharing Your Information">
        <p>We share information only where needed to provide our services:</p>

        <SubSection title="A. With doctors and clinics">
          <p>
            When you book a consultation or appointment, the doctor and the relevant clinic receive
            the details needed to provide care, including your name, age, gender, symptoms, and
            any documents you upload.
          </p>
        </SubSection>

        <SubSection title="B. With service providers">
          <p>
            We use trusted providers for cloud hosting, data storage, one-time password delivery,
            payment processing, messaging, analytics, and security. They process information on our
            behalf and under contractual confidentiality obligations.
          </p>
        </SubSection>

        <SubSection title="C. For legal reasons">
          <p>
            We may disclose information where required by law, a court order, or a valid government
            request, or to protect the safety of patients, doctors, or others.
          </p>
        </SubSection>

        <SubSection title="D. Business transfers">
          <p>
            If Sabka Doctor is involved in a merger, acquisition, or sale of assets, information may
            be transferred subject to applicable law and this policy.
          </p>
        </SubSection>

        <p className="pt-1">We do not sell your personal information.</p>
      </PolicySection>

      <PolicySection title="Doctors' Responsibility for Medical Records">
        <p>
          Doctors and clinics that provide care through Sabka Doctor may keep medical records as
          required by medical and legal standards. They are responsible for their own handling of
          those records, in addition to this policy.
        </p>
      </PolicySection>

      <PolicySection title="Video Consultations">
        <p>
          Video consultations are end-to-end encrypted [confirm the technical method and whether any
          recording happens]. [State clearly whether consultations are recorded, who can access any
          recording, and how long it is kept. If no recording is made, say so.]
        </p>
      </PolicySection>

      <PolicySection title="Data Retention">
        <p>We keep your information only as long as needed for the purposes described above, including:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            account information: for as long as your account is active, and for [X] years after
            closure where required by law
          </li>
          <li>
            medical records and prescriptions: for [X] years, as required by applicable medical
            record rules
          </li>
          <li>payment records: for [X] years, as required by tax and accounting law</li>
          <li>technical logs: for [X] months</li>
        </ul>
        <p>When information is no longer needed, we delete it or make it anonymous.</p>
      </PolicySection>

      <PolicySection title="Data Security">
        <p>
          We use reasonable technical and organisational measures to protect your information,
          including:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>encryption of data in transit and at rest [confirm]</li>
          <li>restricted access for staff, based on need</li>
          <li>secure authentication through one-time passwords</li>
          <li>monitoring and logging of access to sensitive data</li>
        </ul>
        <p>
          No system is completely secure, and we cannot guarantee absolute security. If we become
          aware of a data breach that affects you, we will inform you and the relevant authorities
          as required by law.
        </p>
      </PolicySection>

      <PolicySection title="Your Rights">
        <p>
          Under applicable law, including the Digital Personal Data Protection Act, 2023, you have
          the right to:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>access the personal information we hold about you</li>
          <li>correct inaccurate or incomplete information</li>
          <li>request deletion of your information, subject to legal retention requirements</li>
          <li>withdraw consent, where processing is based on consent</li>
          <li>raise a grievance and receive a response within the time required by law</li>
          <li>nominate another person to exercise your rights in case of death or incapacity</li>
        </ul>
        <p>
          To use these rights, contact us using the details in Section 13. We may need to verify
          your identity before acting on a request.
        </p>
      </PolicySection>

      <PolicySection title="Children and Minors">
        <p>
          Consultations for a child or a person under 18 must be booked by a parent or legal
          guardian. We do not knowingly collect information from children without verifiable consent
          from a parent or legal guardian. If you believe a child&apos;s information was provided
          without consent, please contact us.
        </p>
      </PolicySection>

      <PolicySection title="Cookies and Tracking">
        <p>We use cookies and similar technologies to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>keep you signed in during a session</li>
          <li>remember your preferences</li>
          <li>understand how the website is used, so we can improve it</li>
          <li>keep the platform secure</li>
        </ul>
        <p>
          You can control cookies through your browser settings. Some features may not work
          properly if cookies are disabled.
        </p>
      </PolicySection>

      <PolicySection title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. For material changes, we will notify
          you through the platform or by email. Please review this page periodically. The date at
          the top shows when the policy was last updated.
        </p>
      </PolicySection>

      <PolicySection title="Contact Us">
        <p>
          If you have questions about this policy, want to exercise your rights, or want to make a
          complaint, please contact us:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Privacy email:{' '}
            <a
              href="mailto:privacy@sabkadoctor.com"
              className="text-[#2393F5] hover:underline"
            >
              [privacy@sabkadoctor.com]
            </a>
          </li>
          <li>
            Support:{' '}
            <a
              href="mailto:support@sabkadoctor.com"
              className="text-[#2393F5] hover:underline"
            >
              [support@sabkadoctor.com]
            </a>
          </li>
          <li>Grievance officer: [Name, contact details]</li>
          <li>Registered address: [Address, city, state, India]</li>
        </ul>
      </PolicySection>
    </LegalPageLayout>
  );
}
