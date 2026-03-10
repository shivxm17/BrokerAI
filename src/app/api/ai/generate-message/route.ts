import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import OpenAI from "openai";

const generateSchema = z.object({
  leadName: z.string().min(1),
  propertyType: z.string().min(1),
  location: z.string().min(1),
  price: z.string().min(1),
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Verify active subscription to use AI features
  if (
    session.user.subscriptionStatus !== "active" &&
    session.user.subscriptionStatus !== "trialing"
  ) {
    return NextResponse.json(
      { error: "Upgrade required to use AI features" },
      { status: 403 },
    );
  }

  try {
    const body = await req.json();
    const { leadName, propertyType, location, price } =
      generateSchema.parse(body);

    const prompt = `
You are a top-performing real estate broker in India. Write a short, professional, and friendly WhatsApp follow-up message for a lead named ${leadName}.
The lead is interested in a ${propertyType} located in ${location} priced around ${price}.
Keep it concise, use a friendly tone, include a clear call to action asking when they are free for a site visit or a quick call. Do not use emojis excessively.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Cost-effective model
      messages: [
        {
          role: "system",
          content: "You are a professional real estate assistant.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 150,
    });

    const message = response.choices[0]?.message?.content?.trim();

    return NextResponse.json({ message }, { status: 200 });
  } catch (error) {
    console.error("AI Generate Message error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.format() }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Failed to generate message" },
      { status: 500 },
    );
  }
}
