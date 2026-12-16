import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Compass, BrainCircuit, Award, User, Building, Mail, BookOpen } from "lucide-react";
import { Logo } from "@/components/Logo";

export default async function TpoStudentDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "TPO") {
    redirect("/tpo-login");
  }

  const { id } = params;

  const student = await prisma.user.findUnique({
    where: { id },
    include: {
      attempts: {
        include: { assessment: true },
      },
      wheelScores: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!student || student.role !== "STUDENT") {
    notFound();
  }

  const preWheel = student.wheelScores.find((w) => w.type === "PRE");
  const postWheel = student.wheelScores.find((w) => w.type === "POST");
  const psychAttempt = student.attempts.find((a) => a.category === "PSYCHOMETRIC" || a.assessment?.type === "PSYCHOMETRIC");
  const postAttempt = student.attempts.find((a) => a.assessment?.type === "POST_TEST" || a.assessment?.type === "APTITUDE");

  const psychScore = psychAttempt?.score ? Math.min(Number(psychAttempt.score), 100) : 0;
  const postScore = postAttempt?.score ? Math.min(Number(postAttempt.score), 100) : 0;

  const preScoresObj = (preWheel?.dimensions as Record<string, number>) || {};
  const postScoresObj = (postWheel?.dimensions as Record<string, number>) || {};

  const dimensions = Object.keys(preScoresObj).length > 0
    ? Object.keys(preScoresObj)
    : Object.keys(postScoresObj).length > 0
    ? Object.keys(postScoresObj)
    : ["Technical Skills", "Problem Solving", "Communication", "Leadership", "Adaptability"];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col text-slate-100">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
          <Logo href="/tpo" size="md" subtitle="TPO Student Report" />
          <Link href="/tpo">
            <Button variant="outline" size="sm" className="gap-2 text-xs border-slate-700 text-slate-300">
              <ChevronLeft size={15} /> Back to Roster
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8 flex-1">
        {/* Student Profile Header */}
        <Card className="border-slate-800 bg-slate-900">
          <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl">
                {student.name?.[0] || "S"}
              </div>
              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  {student.name}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Mail size={13} className="text-emerald-400" /> {student.email}</span>
                  <span className="flex items-center gap-1"><Building size={13} className="text-emerald-400" /> {student.collegeName || "Institution"}</span>
                  <span className="font-mono text-emerald-300">Roll: {student.rollNumber || "N/A"}</span>
                  <span className="font-mono text-slate-400">Branch: {student.branch || "N/A"}</span>
                  <span className="font-mono text-slate-400">Batch: {student.batch || "N/A"}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge className={`text-xs px-3 py-1.5 font-semibold ${
                (postScore >= 80 || psychScore >= 80)
                  ? "bg-emerald-600 text-white"
                  : (postScore >= 60 || psychScore >= 60)
                  ? "bg-blue-600 text-white"
                  : "bg-amber-600 text-white"
              }`}>
                {((postScore >= 80 || psychScore >= 80)) ? "Industry Ready (≥80%)" : ((postScore >= 60 || psychScore >= 60)) ? "Placement Proficient (≥60%)" : "Core Developing"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Scores Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-slate-800 bg-slate-900">
            <CardContent className="p-5">
              <div className="text-xs text-slate-400">Psychometric Score</div>
              <div className="text-2xl font-bold text-white mt-1">{psychScore.toFixed(1)}%</div>
            </CardContent>
          </Card>
          <Card className="border-slate-800 bg-slate-900">
            <CardContent className="p-5">
              <div className="text-xs text-slate-400">Pre-Wheel Average</div>
              <div className="text-2xl font-bold text-emerald-400 mt-1">{preWheel?.averageScore ? preWheel.averageScore.toFixed(1) : "—"} / 10</div>
            </CardContent>
          </Card>
          <Card className="border-slate-800 bg-slate-900">
            <CardContent className="p-5">
              <div className="text-xs text-slate-400">Post Assessment Score</div>
              <div className="text-2xl font-bold text-white mt-1">{postScore.toFixed(1)}%</div>
            </CardContent>
          </Card>
          <Card className="border-slate-800 bg-slate-900">
            <CardContent className="p-5">
              <div className="text-xs text-slate-400">Post-Wheel Average</div>
              <div className="text-2xl font-bold text-emerald-400 mt-1">{postWheel?.averageScore ? postWheel.averageScore.toFixed(1) : "—"} / 10</div>
            </CardContent>
          </Card>
        </div>

        {/* Competency Radar Comparison Chart */}
        <Card className="border-slate-800 bg-slate-900">
          <CardContent className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-400" /> Pre vs Post Assessment Competency Wheel
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Comparison of 5 core competency dimensions rated by the student (scale 1-10).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-2">
              {dimensions.map((dim) => {
                const preVal = preScoresObj[dim] || 0;
                const postVal = postScoresObj[dim] || 0;
                return (
                  <div key={dim} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="font-semibold text-xs text-white truncate" title={dim}>{dim}</div>
                    <div className="space-y-1.5 text-xs font-mono">
                      <div className="flex justify-between text-slate-400">
                        <span>Pre:</span>
                        <span className="text-emerald-400 font-bold">{preVal}/10</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(preVal / 10) * 100}%` }} />
                      </div>

                      <div className="flex justify-between text-slate-400 pt-1">
                        <span>Post:</span>
                        <span className="text-teal-400 font-bold">{postVal}/10</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-teal-400 h-full rounded-full" style={{ width: `${(postVal / 10) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
