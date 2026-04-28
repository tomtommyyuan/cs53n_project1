"use client";

import { Topic } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { BookOpen } from "lucide-react";

interface TopicListProps {
  topics: Topic[];
  onConfidenceChange: (index: number, value: number) => void;
}

export function TopicList({ topics, onConfidenceChange }: TopicListProps) {
  if (!topics.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <BookOpen className="h-4 w-4" />
          Extracted Topics ({topics.length})
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Adjust your confidence per topic to personalize the plan
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {topics.map((topic, i) => (
          <div key={i} className="space-y-2 pb-3 border-b last:border-b-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm">{topic.name}</span>
                  <Badge variant="secondary" className="text-[10px]">
                    Importance: {topic.importance}/10
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {topic.concepts.slice(0, 4).map((c) => (
                    <Badge
                      key={c}
                      variant="outline"
                      className="text-[10px] font-normal"
                    >
                      {c}
                    </Badge>
                  ))}
                  {topic.concepts.length > 4 && (
                    <span className="text-[10px] text-muted-foreground">
                      +{topic.concepts.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-muted-foreground w-20 shrink-0">
                Confidence: {Math.round(topic.confidence * 100)}%
              </span>
              <Slider
                value={[topic.confidence]}
                min={0}
                max={1}
                step={0.1}
                onValueChange={(v) => onConfidenceChange(i, Array.isArray(v) ? v[0] : v)}
                className="flex-1"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
