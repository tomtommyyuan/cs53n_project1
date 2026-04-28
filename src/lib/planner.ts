import { Topic, TopicAllocation, StudyPlan } from "@/types";

export function generateStudyPlan(
  topics: Topic[],
  totalMinutes: number,
  examType: string
): StudyPlan {
  const scored = topics.map((topic) => {
    const normalizedImportance = topic.importance / 10;
    const priorityScore = normalizedImportance * (1 - topic.confidence);
    return { topic, priorityScore };
  });

  scored.sort((a, b) => b.priorityScore - a.priorityScore);

  const totalScore = scored.reduce((sum, s) => sum + s.priorityScore, 0);

  const allocations: TopicAllocation[] = scored.map((s, index) => {
    const rawMinutes =
      totalScore > 0
        ? (s.priorityScore / totalScore) * totalMinutes
        : totalMinutes / scored.length;

    const allocatedMinutes = Math.max(5, Math.round(rawMinutes / 5) * 5);

    let category: TopicAllocation["category"];
    const rank = index / scored.length;
    if (rank < 0.4) category = "must-cover";
    else if (rank < 0.75) category = "recommended";
    else category = "optional";

    return {
      topic: s.topic,
      priorityScore: Math.round(s.priorityScore * 100) / 100,
      allocatedMinutes,
      category,
    };
  });

  // Normalize so total matches the budget
  const currentTotal = allocations.reduce(
    (sum, a) => sum + a.allocatedMinutes,
    0
  );
  if (currentTotal > 0 && currentTotal !== totalMinutes) {
    const scale = totalMinutes / currentTotal;
    let remaining = totalMinutes;
    for (let i = 0; i < allocations.length - 1; i++) {
      allocations[i].allocatedMinutes = Math.max(
        5,
        Math.round((allocations[i].allocatedMinutes * scale) / 5) * 5
      );
      remaining -= allocations[i].allocatedMinutes;
    }
    allocations[allocations.length - 1].allocatedMinutes = Math.max(
      5,
      remaining
    );
  }

  return {
    totalMinutes,
    examType,
    allocations,
    generatedAt: new Date().toISOString(),
  };
}
