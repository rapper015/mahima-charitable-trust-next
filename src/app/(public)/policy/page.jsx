// app/privacy/page.tsx

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <h1 className="text-3xl font-bold text-fuchsia-700 mb-6">Privacy Policy</h1>

      <p className="mb-4">
        This Privacy Policy describes how Mahima Charitable Trust collects, uses, and protects your information when you interact with our website and services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
      <p className="mb-2 font-medium">a) Personal Information</p>
      <p className="mb-4">
        When you make a donation, register for an event, or contact us, we may collect personal details such as your name, email address, phone number, billing information, and donation history.
      </p>

      <p className="mb-2 font-medium">b) Non-Personal Information</p>
      <p className="mb-4">
        We may collect non-identifiable data such as browser type, device type, IP address, and site usage patterns through cookies or analytics tools to improve user experience.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc list-inside mb-4 space-y-1">
        <li>To process and acknowledge your donations.</li>
        <li>To send you updates about our trust activities and events (only with your consent).</li>
        <li>To comply with legal and regulatory obligations.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Data Security</h2>
      <p className="mb-4">
        We implement appropriate technical and organizational safeguards to ensure your personal information is protected against unauthorized access, misuse, or disclosure.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Sharing of Information</h2>
      <p className="mb-4">
        We do not sell, trade, or rent your personal information. We may share data with service providers (e.g., payment gateways) only to the extent necessary to complete transactions or fulfill legal requirements.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Your Rights</h2>
      <p className="mb-4">
        You may request access, correction, or deletion of your personal data at any time by writing to us at <a href="mailto:info@mahimacharitabletrust.org" className="text-fuchsia-700 underline">info@mahimacharitabletrust.org</a>.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Policy Updates</h2>
      <p className="mb-4">
        We reserve the right to update this Privacy Policy at any time. Updates will be posted on this page with a revised effective date.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Contact Us</h2>
      <p className="mb-4">
        If you have any questions or concerns about this policy, please contact us at:  
        <br />
        <span className="font-medium">Mahima Charitable Trust, Belur, Howrah 711202</span>  
        <br />
        <a href="mailto:info@mahimacharitabletrust.org" className="text-fuchsia-700 underline">info@mahimacharitabletrust.org</a>
      </p>
    </div>
  );
}
