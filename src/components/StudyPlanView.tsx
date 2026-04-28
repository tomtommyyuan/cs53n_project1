"use client";

import { StudyPlan } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CalendarClock, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface StudyPlanViewProps {
  plan: StudyPlan;
}

function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

const categoryColors = {
  "must-cover": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  recommended:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  optional:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export function StudyPlanView({ plan }: StudyPlanViewProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const maxMinutes = Math.max(...plan.allocations.map((a) => a.allocatedMinutes));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <CalendarClock className="h-4 w-4" />
          Study Plan
        </CardTitle>
        <div className="flex gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatTime(plan.totalMinutes)} total
          </span>
          <span>For: {plan.examType}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {plan.allocations.map((alloc, i) => (
          <div
            key={i}
            className="rounded-lg border p-3 hover:bg-muted/50 transition-colors cursor-pointer"
            onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="text-xs font-medium text-muted-foreground w-5">
                  {i + 1}
                </span>
                <span className="font-medium text-sm truncate">
                  {alloc.topic.name}
                </span>
                <Badge
                  className={`text-[10px] shrink-0 ${categoryColors[alloc.category]}`}
                >
                  {alloc.category}
                </Badge>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm font-mono font-medium">
                  {formatTime(alloc.allocatedMinutes)}
                </span>
                {expandedIndex === i ? (
                  <ChevronUp className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
              </div>
            </div>
            <Progress
              value={(alloc.allocatedMinutes / maxMinutes) * 100}
              className="h-1.5 mt-2"
            />
            {expandedIndex === i && (
              <div className="mt-3 pt-3 border-t space-y-2">
                <div className="flex flex-wrap gap-1">
                  {alloc.topic.concepts.map((c) => (
                    <Badge
                      key={c}
                      variant="outline"
                      className="text-[10px] font-normal"
                    >
                      {c}
                    </Badge>
                  ))}
                </div>
                {alloc.topic.prerequisites.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Prerequisites: {alloc.topic.prerequisites.join(", ")}
                  </p>
                )}
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span>
                    Priority score: {alloc.priorityScore}
                  </span>
                  <span>
                    Importance: {alloc.topic.importance}/10
                  </span>
                  <span>
                    Confidence: {Math.round(alloc.topic.confidence * 100)}%
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
