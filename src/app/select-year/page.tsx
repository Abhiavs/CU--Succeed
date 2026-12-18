"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
} from "lucide-react";
import { Logo } from "@/components/Logo";

const YEARS = [
  { id: "1st", label: "1st Year", subtitle: "Undergraduate • First Year" },
  { id: "2nd", label: "2nd Year", subtitle: "Undergraduate • Second Year" },
  { id: "3rd", label: "3rd Year", subtitle: "Undergraduate • Third Year" },
  { id: "4th", label: "4th Year", subtitle: "Undergraduate • Final Year" },
];

export default function SelectYearPage() {
  const router = useRouter();

  const [selectedYear, setSelectedYear] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState("");

  const handleContinue = () => {
    if (!selectedYear || !selectedAssessment) return;

    sessionStorage.setItem("selectedYear", selectedYear);
    sessionStorage.setItem("assessmentType", selectedAssessment);

    router.push(
      `/student/assessment-selection?year=${encodeURIComponent(
        selectedYear
      )}&assessment=${encodeURIComponent(selectedAssessment)}`
    );
  };

  return (
    <div className="flex justify-center items-center min-h-screen relative overflow-hidden bg-gray-50 dark:bg-[#0b2227] p-4 transition-colors">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#006f73]/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#6fbf58]/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <Card className="border-gray-200 dark:border-slate-800 bg-white dark:bg-[#143a41] shadow-2xl w-full max-w-2xl relative transition-colors">
        <CardContent className="p-8 sm:p-10 space-y-8">

          {/* Branding */}
          <div className="text-center space-y-3 flex flex-col items-center">
            <Logo href="/" size="lg" />

            <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] text-xs">
              CU-SUCCEED
            </Badge>

            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
              Assessment Setup
            </h1>

            <p className="text-sm text-gray-500 dark:text-slate-300">
              Select your academic year and assessment type to continue.
            </p>
          </div>

          {/* Step 1: Academic Year */}
          <div className="space-y-3">
            <div>
              <div className="text-[11px] font-mono font-semibold text-[#006f73] dark:text-emerald-400 uppercase">
                Step 1
              </div>

              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Select Academic Year
              </h2>

              <p className="text-xs text-gray-500 dark:text-slate-300 mt-1">
                Choose your current academic year.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {YEARS.map((y) => (
                <button
                  key={y.id}
                  type="button"
                  onClick={() => setSelectedYear(y.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    selectedYear === y.id
                      ? "border-[#006f73] bg-[#006f73]/10 ring-1 ring-[#006f73]"
                      : "border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950/50 hover:border-[#006f73]/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          selectedYear === y.id
                            ? "bg-[#006f73]/20 text-[#006f73] dark:text-emerald-400"
                            : "bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400"
                        }`}
                      >
                        <GraduationCap className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="font-bold text-gray-900 dark:text-white text-sm">
                          {y.label}
                        </div>

                        <div className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                          {y.subtitle}
                        </div>
                      </div>
                    </div>

                    {selectedYear === y.id && (
                      <CheckCircle2 className="w-4 h-4 text-[#006f73] dark:text-emerald-400 flex-shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Pre-Assessment */}
          <div className="space-y-3">
            <div>
              <div className="text-[11px] font-mono font-semibold text-[#006f73] dark:text-emerald-400 uppercase">
                Step 2
              </div>

              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Select Assessment
              </h2>

              <p className="text-xs text-gray-500 dark:text-slate-300 mt-1">
                Your initial assessment is a Pre-Assessment.
              </p>
            </div>

            <button
              type="button"
              disabled={!selectedYear}
              onClick={() => setSelectedAssessment("PRE")}
              className={`w-full p-5 rounded-xl border text-left transition-all ${
                !selectedYear
                  ? "border-gray-200 dark:border-slate-800 bg-gray-100 dark:bg-slate-950/30 opacity-50 cursor-not-allowed"
                  : selectedAssessment === "PRE"
                  ? "border-[#006f73] bg-[#006f73]/10 ring-1 ring-[#006f73]"
                  : "border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950/50 hover:border-[#006f73]/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      selectedAssessment === "PRE"
                        ? "bg-[#006f73]/20 text-[#006f73] dark:text-emerald-400"
                        : "bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400"
                    }`}
                  >
                    <BrainCircuit className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">
                      Pre-Assessment
                    </div>

                    <div className="text-xs text-gray-500 dark:text-slate-400 mt-1">
                      Initial student competency assessment
                    </div>
                  </div>
                </div>

                {selectedAssessment === "PRE" && (
                  <CheckCircle2 className="w-5 h-5 text-[#006f73] dark:text-emerald-400" />
                )}
              </div>
            </button>
          </div>

          {/* Continue */}
          <Button
            type="button"
            onClick={handleContinue}
            disabled={!selectedYear || !selectedAssessment}
            size="lg"
            className="w-full bg-[#006f73] hover:bg-[#14574f] text-white rounded-2xl font-semibold"
          >
            <span className="flex items-center gap-2">
              Continue to Assessment Selection
              <ArrowRight className="w-4 h-4" />
            </span>
          </Button>

          <p className="text-center text-xs text-gray-500 dark:text-slate-400">
            Your selection will be used for this assessment session.
          </p>

        </CardContent>
      </Card>
    </div>
  );
}
