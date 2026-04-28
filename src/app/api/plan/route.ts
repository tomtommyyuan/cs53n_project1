import { NextRequest, NextResponse } from "next/server";
import { generateStudyPlan } from "@/lib/planner";
import { Topic } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topics, totalMinutes, examType } = body as {
      topics: Topic[];
      totalMinutes: number;
      examType: string;
    };

    if (!topics?.length || !totalMinutes || !examType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const plan = generateStudyPlan(topics, totalMinutes, examType);
    return NextResponse.json(plan);
  } catch (error) {
    console.error("Plan error:", error);
    return NextResponse.json(
      { error: "Failed to generate plan" },
      { status: 500 }
    );
  }
}
