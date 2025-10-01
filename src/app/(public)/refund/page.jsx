// app/refund/page.tsx

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <h1 className="text-3xl font-bold text-fuchsia-700 mb-6">Refund Policy</h1>

      <p className="mb-4">
        At Mahima Charitable Trust, we deeply value your contributions and support in fulfilling our mission. Since we operate as a charitable trust, all donations are treated with utmost care and integrity.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. No Refunds on Donations</h2>
      <p className="mb-4">
        All donations made to Mahima Charitable Trust are final and non-refundable. This policy applies to one-time as well as recurring contributions, regardless of the donation amount.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Exceptions</h2>
      <p className="mb-4">
        Refunds may only be granted in rare circumstances where:
      </p>
      <ul className="list-disc list-inside mb-4 space-y-1">
        <li>A technical error resulted in an incorrect or duplicate payment.</li>
        <li>A transaction was made fraudulently or without the donor’s consent.</li>
      </ul>
      <p className="mb-4">
        In such cases, please contact us within 7 days of the transaction with valid proof and transaction details.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Refund Process</h2>
      <p className="mb-4">
        If a refund is approved, it will be processed to the original payment method within 7–10 business days. We will notify you via email once the refund is initiated.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Contact</h2>
      <p className="mb-4">
        For any refund-related queries, please write to us at <a href="mailto:info@mahimacharitabletrust.org" className="text-fuchsia-700 underline">info@mahimacharitabletrust.org</a> with your transaction ID and reason for the request.
      </p>
    </div>
  );
}
