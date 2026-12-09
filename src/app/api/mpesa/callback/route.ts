import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("🔔 M-Pesa Callback Received:", JSON.stringify(body, null, 2));

    const { Body } = body;
    const { stkCallback } = Body;
    const { CheckoutRequestID, ResultCode, CallbackMetadata } = stkCallback;

    if (ResultCode === 0) {
      const metadata = CallbackMetadata.Item;
      const receipt = metadata.find((item: any) => item.Name === "MpesaReceiptNumber")?.Value;
      const phone = metadata.find((item: any) => item.Name === "PhoneNumber")?.Value;

      console.log(`✅ Payment Success! Receipt: ${receipt}, Phone: ${phone}`);
      
      // We will add the database update here next!
      
    } else {
      console.log(`❌ Payment Failed. ResultCode: ${ResultCode}`);
    }

    return NextResponse.json({ ResultCode: 0, ResultDesc: "Success" });
  } catch (error) {
    console.error("Callback Error:", error);
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Error" }, { status: 500 });
  }
}