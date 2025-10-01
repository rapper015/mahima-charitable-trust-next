// app/terms/page.tsx

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <h1 className="text-3xl font-bold text-primary mb-6">Terms & Conditions</h1>

      <p className="mb-4">
        Welcome to Mahima Charitable Trust. By accessing our website, you agree to comply with and be bound by the following terms and conditions.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Use of Our Website</h2>
      <p className="mb-4">
        This website is operated for the purpose of sharing information about our charitable activities, accepting donations, and serving the community. You agree not to misuse the content or features for unlawful or unethical purposes.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Donations</h2>
      <p className="mb-4">
        All donations are voluntary and non-refundable unless explicitly stated otherwise in our refund policy. We use secure third-party payment processors, and your data is protected as per our privacy policy.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Intellectual Property</h2>
      <p className="mb-4">
        All content on this site including sermons, images, and writings are the property of Mahima Charitable Trust and may not be reproduced without written permission.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Changes to Terms</h2>
      <p className="mb-4">
        We may update these terms at any time. Continued use of the website means you accept any changes made.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Contact</h2>
      <p className="mb-4">
        For questions regarding these terms, please contact us at <a href="mailto:info@mahimacharitabletrust.org" className="text-primary underline">info@mahimacharitabletrust.org</a>.
      </p>
    </div>
  );
}
