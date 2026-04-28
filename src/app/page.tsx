"use client";

import { useState, useCallback } from "react";
import { FileUpload } from "@/components/FileUpload";
import { GoalForm } from "@/components/GoalForm";
import { TopicList } from "@/components/TopicList";
import { StudyPlanView } from "@/components/StudyPlanView";
import { TimeChart } from "@/components/TimeChart";
import { ProblemTable } from "@/components/ProblemTable";
import { Topic, StudyPlan, PsetAnalysis, ParseResult } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  GraduationCap,
  Loader2,
  ArrowDown,
  CheckCircle2,
  BookOpen,
  Clock,
  Target,
} from "lucide-react";

type Step = "upload" | "configure" | "plan";

export default function Home() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [psetAnalysis, setPsetAnalysis] = useState<PsetAnalysis | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("upload");

  const handleFileParsed = useCallback((data: unknown) => {
    const result = data as ParseResult;
    setTopics(result.topics);
    setFileName(result.fileName);
    setPlan(null);
    setPsetAnalysis(null);
    setStep("configure");
  }, []);

  const handleConfidenceChange = useCallback(
    (index: number, value: number) => {
      setTopics((prev) => {
        const updated = [...prev];
        updated[index] = { ...updated[index], confidence: value };
        return updated;
      });
    },
    []
  );

  const handleGeneratePlan = useCallback(
    async (examType: string, totalHours: number) => {
      setIsGenerating(true);
      try {
        const res = await fetch("/api/plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topics,
            totalMinutes: Math.round(totalHours * 60),
            examType,
          }),
        });
        if (!res.ok) throw new Error("Failed to generate plan");
        const data = await res.json();
        setPlan(data);
        setStep("plan");
      } catch (err) {
        console.error(err);
      } finally {
        setIsGenerating(false);
      }
    },
    [topics]
  );

  const handlePsetAnalyzed = useCallback((data: unknown) => {
    setPsetAnalysis(data as PsetAnalysis);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="font-semibold text-sm">StudyPlanner</span>
          </div>
          {fileName && (
            <Badge variant="secondary" className="text-xs">
              {fileName}
            </Badge>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[
            { key: "upload", label: "Upload", icon: BookOpen },
            { key: "configure", label: "Configure", icon: Target },
            { key: "plan", label: "Plan", icon: Clock },
          ].map(({ key, label, icon: Icon }, i) => (
            <div key={key} className="flex items-center gap-2">
              {i > 0 && (
                <div
                  className={`w-8 h-px ${
                    step === key || (step === "plan" && key === "configure")
                      ? "bg-primary"
                      : "bg-border"
                  }`}
                />
              )}
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  step === key
                    ? "bg-primary text-primary-foreground"
                    : (step === "configure" && key === "upload") ||
                        (step === "plan" &&
                          (key === "upload" || key === "configure"))
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {(step === "configure" && key === "upload") ||
                (step === "plan" &&
                  (key === "upload" || key === "configure")) ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <Icon className="h-3 w-3" />
                )}
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Step 1: Upload */}
        {step === "upload" && (
          <div className="max-w-lg mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-bold tracking-tight">
                Adaptive Study Planner
              </h1>
              <p className="text-sm text-muted-foreground">
                Upload your course materials and get a time-optimized, prioritized study plan.
              </p>
            </div>
            <FileUpload
              onFileProcessed={handleFileParsed}
              endpoint="/api/parse"
              label="Upload lecture notes, slides, or syllabus"
            />
          </div>
        )}

        {/* Step 2: Configure */}
        {step === "configure" && (
          <div className="space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-lg font-semibold">
                Review Topics & Set Your Goal
              </h2>
              <p className="text-xs text-muted-foreground">
                Adjust confidence levels and set your study constraints
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <TopicList
                  topics={topics}
                  onConfidenceChange={handleConfidenceChange}
                />
              </div>
              <div className="space-y-4">
                <GoalForm
                  onSubmit={handleGeneratePlan}
                  disabled={isGenerating || topics.length === 0}
                />
                {isGenerating && (
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground py-4">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating plan...
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Plan */}
        {step === "plan" && plan && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Your Study Plan</h2>
                <p className="text-xs text-muted-foreground">
                  Optimized for {plan.examType} preparation
                </p>
              </div>
              <button
                onClick={() => setStep("configure")}
                className="text-xs text-primary hover:underline"
              >
                Adjust & Regenerate
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <StudyPlanView plan={plan} />

                {/* Pset Analyzer */}
                <Separator />
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <ArrowDown className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">
                      Optional: Analyze a Problem Set
                    </span>
                  </div>
                  <FileUpload
                    onFileProcessed={handlePsetAnalyzed}
                    endpoint="/api/analyze"
                    label="Upload a problem set to get prioritized problems"
                    extraFormData={{
                      topicNames: JSON.stringify(
                        topics.map((t) => t.name)
                      ),
                    }}
                  />
                </div>

                {psetAnalysis && (
                  <ProblemTable
                    problems={psetAnalysis.problems}
                    totalEstimatedMinutes={psetAnalysis.totalEstimatedMinutes}
                  />
                )}
              </div>

              <div className="space-y-6">
                <TimeChart plan={plan} />

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border p-3 text-center">
                    <div className="text-2xl font-bold">
                      {plan.allocations.filter(
                        (a) => a.category === "must-cover"
                      ).length}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      Must-Cover Topics
                    </div>
                  </div>
                  <div className="rounded-lg border p-3 text-center">
                    <div className="text-2xl font-bold">
                      {plan.allocations.filter(
                        (a) => a.category === "optional"
                      ).length}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      Skip If Short on Time
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t mt-16 py-4">
        <div className="max-w-5xl mx-auto px-4 text-center text-xs text-muted-foreground">
          Adaptive Study Planner &middot; CS53N Project
        </div>
      </footer>
    </div>
  );
}
