import { NextRequest, NextResponse } from "next/server";
import { extractTextFromPDF } from "@/lib/pdf";
import { analyzePset } from "@/lib/openai";
import { Problem } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const topicNamesRaw = formData.get("topicNames") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let text: string;
    if (file.name.endsWith(".pdf")) {
      text = await extractTextFromPDF(buffer);
    } else {
      text = buffer.toString("utf-8");
    }

    const topicNames = topicNamesRaw ? JSON.parse(topicNamesRaw) : [];
    const result = await analyzePset(text, topicNames);

    const problems: Problem[] = (result.problems || []).map(
      (p: Problem, i: number) => {
        let priority: Problem["priority"];
        if (p.difficulty >= 4) priority = "high";
        else if (p.difficulty >= 2) priority = "medium";
        else priority = "low";

        return {
          ...p,
          id: p.id || String(i + 1),
          priority,
        };
      }
    );

    problems.sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.priority] - order[b.priority];
    });

    return NextResponse.json({
      problems,
      totalEstimatedMinutes: problems.reduce(
        (sum, p) => sum + p.estimatedMinutes,
        0
      ),
    });
  } catch (error) {
    console.error("Analyze error:", error);
    return NextResponse.json(
      { error: "Failed to analyze problem set" },
      { status: 500 }
    );
  }
}
