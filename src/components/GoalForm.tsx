"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Target } from "lucide-react";

interface GoalFormProps {
  onSubmit: (examType: string, totalHours: number) => void;
  disabled?: boolean;
}

const EXAM_TYPES = ["Midterm", "Final", "Quiz", "Problem Set", "Project"];

export function GoalForm({ onSubmit, disabled }: GoalFormProps) {
  const [examType, setExamType] = useState("Midterm");
  const [hours, setHours] = useState("6");

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Target className="h-4 w-4" />
          Study Goal
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Exam Type</Label>
          <div className="flex flex-wrap gap-2">
            {EXAM_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setExamType(type)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  examType === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="hours">Total Study Time (hours)</Label>
          <Input
            id="hours"
            type="number"
            min="0.5"
            max="100"
            step="0.5"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </div>

        <Button
          className="w-full"
          onClick={() => onSubmit(examType, parseFloat(hours))}
          disabled={disabled || !hours || parseFloat(hours) <= 0}
        >
          Generate Study Plan
        </Button>
      </CardContent>
    </Card>
  );
}
