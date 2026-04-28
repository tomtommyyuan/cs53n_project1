"use client";

import { Problem } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClipboardList } from "lucide-react";

interface ProblemTableProps {
  problems: Problem[];
  totalEstimatedMinutes: number;
}

const priorityColors = {
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export function ProblemTable({
  problems,
  totalEstimatedMinutes,
}: ProblemTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <ClipboardList className="h-4 w-4" />
          Problem Set Analysis
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          {problems.length} problems &middot; ~{totalEstimatedMinutes} min total
        </p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="text-left py-2 pr-2">#</th>
                <th className="text-left py-2 pr-2">Problem</th>
                <th className="text-left py-2 pr-2">Concepts</th>
                <th className="text-center py-2 pr-2">Difficulty</th>
                <th className="text-center py-2 pr-2">Priority</th>
                <th className="text-right py-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {problems.map((p) => (
                <tr key={p.id} className="border-b last:border-b-0">
                  <td className="py-2.5 pr-2 font-mono text-xs text-muted-foreground">
                    {p.id}
                  </td>
                  <td className="py-2.5 pr-2 font-medium max-w-[200px] truncate">
                    {p.title}
                  </td>
                  <td className="py-2.5 pr-2">
                    <div className="flex flex-wrap gap-1">
                      {p.concepts.slice(0, 3).map((c) => (
                        <Badge
                          key={c}
                          variant="outline"
                          className="text-[10px] font-normal"
                        >
                          {c}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="py-2.5 pr-2 text-center">
                    <span className="font-mono text-xs">{p.difficulty}/5</span>
                  </td>
                  <td className="py-2.5 pr-2 text-center">
                    <Badge className={`text-[10px] ${priorityColors[p.priority]}`}>
                      {p.priority}
                    </Badge>
                  </td>
                  <td className="py-2.5 text-right font-mono text-xs">
                    {p.estimatedMinutes}m
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
