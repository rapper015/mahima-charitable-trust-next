import { connectDB } from "@/lib/db";
import DonationModel from "@/models/DonationModel";
import { getPayPalAccessToken } from "@/utils/paypalUtility";
import { NextResponse } from "next/server";

const PAYPAL_BASE =
  process.env.NEXT_PUBLIC_PAYPAL_MODE === 'live'
    ? 'https://api.paypal.com'
    : 'https://api-m.sandbox.paypal.com'; // Use sandbox for testing

export async function POST(req) {
  try {
    const { orderID, transactionId } = await req.json();

    if (!orderID || !transactionId) {
      return NextResponse.json({ message: "Missing data" }, { status: 400 });
    }

    await connectDB();

    // Fetch capture details from PayPal
    const accessToken = await getPayPalAccessToken(); // your own helper to get token

    const response = await fetch(`${PAYPAL_BASE}/v2/checkout/orders/${orderID}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const capture = await response.json();

    if (capture.status === "COMPLETED") {
      // Find and update existing donation
      const updated = await DonationModel.findOneAndUpdate(
        { transactionId },
        {
          $set: {
            paypal_order_id: orderID,
            amount: capture.purchase_units[0].amount.value,
            currency: capture.purchase_units[0].amount.currency_code,
            status: "success",
          },
        },
        { new: true }
      );

      if (!updated) {
        return NextResponse.json({ message: "Donation not found" }, { status: 404 });
      }

      return NextResponse.json({ message: "Donation verified", success:true }, { status: 200 });
    } else {
      return NextResponse.json({ message: "Payment not completed" }, { status: 400 });
    }
  } catch (error) {
    console.error("PayPal Verify Error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
