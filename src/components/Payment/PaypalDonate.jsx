'use client'

import { useCallback } from 'react'
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'
import { jsPDF } from 'jspdf'
import { DollarSign } from 'lucide-react'

const PayPalDonate = () => {
  const createOrder = useCallback((data, actions) => {
    return actions.order.create({
      purchase_units: [
        {
          amount: {
            value: '10.00', // You can make this dynamic
          },
        },
      ],
    })
  }, [])

  const onApprove = useCallback(async (data, actions) => {
    const details = await actions.order.capture()

    // ✅ Generate PDF receipt
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('Donation Receipt', 20, 20)

    doc.setFontSize(12)
    doc.text(`Donor: ${details.payer.name.given_name} ${details.payer.name.surname}`, 20, 40)
    doc.text(`Email: ${details.payer.email_address}`, 20, 50)
    doc.text(`Amount: $${details.purchase_units[0].amount.value}`, 20, 60)
    doc.text(`Transaction ID: ${details.id}`, 20, 70)
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 80)

    doc.save('Donation-Receipt.pdf')
    alert('Thank you for your donation!')
  }, [])

  return (
    <div className="bg-fuchsia-50 p-8 rounded-2xl shadow-lg text-center">
      <DollarSign className="text-primary mb-4 mx-auto" size={32} />
      <h3 className="text-xl font-bold text-primary mb-2">Give via PayPal</h3>
      <p className="text-gray-600 mb-6">
        Donate internationally via PayPal. Every gift is a blessing.
      </p>

      <PayPalScriptProvider options={{ clientId: 'AZOgRgRhmuTUQgtTWxeBEMJfSIbcg-2kVeW4QiHq3X43XfMmpThhep8QFNe2vDIryOI3lPto5hw2p02w', currency: 'USD' }}>
        <PayPalButtons
          createOrder={createOrder}
          onApprove={onApprove}
          style={{
            shape: 'pill',
            color: 'blue',
            layout: 'vertical',
            label: 'donate',
          }}
        />
      </PayPalScriptProvider>
    </div>
  )
}

export default PayPalDonate
