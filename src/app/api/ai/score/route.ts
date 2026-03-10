import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const scoreSchema = z.object({
  leadId: z.string(),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { leadId } = scoreSchema.parse(body);

    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
      include: { activities: true },
    });

    if (!lead || lead.userId !== session.user.id) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    // Logical Scoring implementation
    let score = 10; // Base score

    // +20 if WhatsApp source
    if (lead.source.toLowerCase() === "whatsapp") {
      score += 20;
    }

    // +40 if site visit done or negotiation
    if (
      lead.status.toLowerCase() === "visit" ||
      lead.status.toLowerCase() === "site_visit"
    ) {
      score += 40;
    } else if (lead.status.toLowerCase() === "negotiation") {
      score += 60;
    }

    // +30 if recent interaction (activity in last 7 days)
    const hasRecentActivity = lead.activities.some((act) => {
      const diffTime = Math.abs(new Date().getTime() - act.createdAt.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    });

    if (hasRecentActivity) {
      score += 30;
    }

    // Cap at 100
    score = Math.min(score, 100);

    // Update lead score in DB
    const updatedLead = await prisma.lead.update({
      where: { id: leadId },
      data: { score },
    });

    return NextResponse.json({ score: updatedLead.score }, { status: 200 });
  } catch (error) {
    console.error("AI Score calculation error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.format() }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Failed to calculate score" },
      { status: 500 },
    );
  }
}
