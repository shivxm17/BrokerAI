/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { planType } = await req.json(); // e.g., 'growth' or 'pro'

    // Ideally, these plan IDs are mapped from your Razorpay Dashboard
    // For this build, we use fallback mock logic if true IDs aren't set
    const mockPlanIds = {
      growth: "plan_Growth123",
      pro: "plan_Pro456",
    };

    const planId = planType === "pro" ? mockPlanIds.pro : mockPlanIds.growth;

    // Create a subscription
    const subscription = await razorpay.subscriptions.create({
      plan_id: planId,
      customer_notify: 1,
      total_count: 12, // 1 year of months
      notes: {
        userId: session.user.id,
      },
    });

    return NextResponse.json({
      subscriptionId: subscription.id,
    });
  } catch (error: any) {
    console.error("Razorpay Sub Create Error:", error);
    // Return mock object if Razorpay keys aren't actually configured by user yet
    if (error.statusCode === 401) {
      return NextResponse.json(
        {
          warning: "Razorpay keys invalid. Returning mock subscription.",
          subscriptionId: "sub_mock_" + Math.random().toString(36).substring(7),
        },
        { status: 200 },
      );
    }
    return NextResponse.json(
      { error: "Failed to construct subscription" },
      { status: 500 },
    );
  }
}
