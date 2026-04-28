export interface Topic {
  name: string;
  concepts: string[];
  importance: number; // 1-10
  prerequisites: string[];
  confidence: number; // 0-1, user-provided or default 0.5
}

export interface TopicAllocation {
  topic: Topic;
  priorityScore: number;
  allocatedMinutes: number;
  category: "must-cover" | "recommended" | "optional";
}

export interface StudyPlan {
  totalMinutes: number;
  examType: string;
  allocations: TopicAllocation[];
  generatedAt: string;
}

export interface Problem {
  id: string;
  title: string;
  concepts: string[];
  difficulty: number; // 1-5
  dependencies: string[];
  estimatedMinutes: number;
  priority: "high" | "medium" | "low";
}

export interface PsetAnalysis {
  problems: Problem[];
  totalEstimatedMinutes: number;
}

export interface ParseResult {
  topics: Topic[];
  rawText: string;
  fileName: string;
}
