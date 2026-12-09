import { NextResponse } from "next/server";
import axios from "axios";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const { phone, amount, userId } = await req.json();

    // 1. Get OAuth Token from Safaricom
    const auth = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
    ).toString("base64");
    
    const tokenResponse = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      { headers: { Authorization: `Basic ${auth}` } }
    );
    const token = tokenResponse.data.access_token;

    // 2. Generate Password & Timestamp
    const timestamp = new Date().toISOString().replace(/[-:T.Z]/g, "").slice(0, 14);
    const password = Buffer.from(
      `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
    ).toString("base64");

    // 3. Send STK Push to Safaricom
    const response = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: process.env.MPESA_SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: `${process.env.NEXT_PUBLIC_BASE_URL}/api/mpesa/callback`,
        AccountReference: "SokoHub",
        TransactionDesc: "Account Activation",
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // 4. Save CheckoutRequestID to user's profile so we know who is paying
    const checkoutId = response.data.CheckoutRequestID;
    if (userId) {
      await supabaseAdmin
        .from("profiles")
        .update({ mpesa_checkout_request_id: checkoutId })
        .eq("id", userId);
    }

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("M-Pesa Error:", error.response?.data || error.message);
    return NextResponse.json({ error: "Failed to initiate payment" }, { status: 500 });
  }
}