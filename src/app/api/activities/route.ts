import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const activitySchema = z.object({
  leadId: z.string().min(1, "Lead ID is required"),
  note: z.string().min(1, "Note cannot be empty"),
  nextFollowUpDate: z.string().optional().nullable(),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const validatedData = activitySchema.parse(body);

    // Ensure the lead belongs to the user
    const lead = await prisma.lead.findUnique({
      where: { id: validatedData.leadId },
    });

    if (!lead || lead.userId !== session.user.id) {
      return NextResponse.json(
        { error: "Lead not found or unauthorized" },
        { status: 403 },
      );
    }

    const activity = await prisma.activity.create({
      data: {
        leadId: validatedData.leadId,
        note: validatedData.note,
        nextFollowUpDate: validatedData.nextFollowUpDate
          ? new Date(validatedData.nextFollowUpDate)
          : null,
      },
    });

    return NextResponse.json(activity, { status: 201 });
  } catch (error) {
    console.error("POST Activity error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.format() }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Failed to log activity" },
      { status: 500 },
    );
  }
}
