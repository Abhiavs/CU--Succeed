import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Award,
  BookOpen,
  Building2,
  UserCheck,
} from "lucide-react";

export default async function StudentDashboardPage() {
  const session = await getServerSession(authOptions);
  const student = await prisma.user.findUnique({
    where: { id: session?.user.id },
    include: {
      attempts: {
        include: {
          assessment: true,
        },
      },
      certificates: {
        include: {
          program: true,
        },
      },
    },
  });

  const year = student?.year || "1st";
  const branch = student?.branch || "Computer Science";
  const collegeName = student?.collegeName || "Pravara Rural Engineering College, Loni";
  const batch = student?.batch || "Batch 2.1";
  const assessmentType = student?.assessmentType || "PRE";

  const completedAttempts = student?.attempts.filter((a) => a.status === "COMPLETED") || [];
  const hasCompletedAssessment = completedAttempts.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#006f73] to-[#14574f] p-8 sm:p-10 text-white shadow-xl">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <Badge className="bg-white/20 text-white border-white/20">
            Student Portal • {batch}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Welcome back, {student?.name || session?.user.name}!
          </h1>
          <p className="text-emerald-100 text-sm max-w-2xl leading-relaxed">
            Ready to continue your professional development journey? Complete your competency assessments and track your skill growth.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-medium">
              <GraduationCap className="w-4 h-4 text-emerald-300" />
              <span>{year} Year</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-medium">
              <BookOpen className="w-4 h-4 text-emerald-300" />
              <span>{branch}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-medium">
              <Building2 className="w-4 h-4 text-emerald-300" />
              <span>{collegeName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Card / Assessment Status */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-gray-200 dark:border-slate-800 bg-white dark:bg-[#143a41] shadow-lg md:col-span-2">
          <CardContent className="p-8 space-y-6 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#006f73] dark:text-emerald-400 uppercase tracking-wider">
                  Assessment Status
                </span>
                <Badge variant={hasCompletedAssessment ? "default" : "secondary"} className={hasCompletedAssessment ? "bg-emerald-600 text-white" : "bg-amber-500/20 text-amber-600 dark:text-amber-400"}>
                  {hasCompletedAssessment ? "Completed" : "Pending Assessment"}
                </Badge>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {hasCompletedAssessment ? "Assessments Submitted Successfully" : "Start Your Competency Assessment"}
              </h2>
              <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
                {hasCompletedAssessment
                  ? "You have completed your evaluations. View your detailed scorecard, skill wheel analysis, and performance reports below."
                  : "Complete your Aptitude and Psychometric evaluations to build your professional profile and unlock personalized insights."}
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              {hasCompletedAssessment ? (
                <>
                  <Link href="/student/results">
                    <Button className="bg-[#006f73] hover:bg-[#14574f] text-white font-semibold">
                      View Scorecard & Results
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/student/wheel">
                    <Button variant="outline" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10 font-semibold">
                      Wheel of Life Analysis
                    </Button>
                  </Link>
                </>
              ) : (
                <Link href="/student/assessment-selection">
                  <Button className="bg-[#006f73] hover:bg-[#14574f] text-white font-semibold px-6 py-3">
                    Start Assessment Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-4">
          <Card className="border-gray-200 dark:border-slate-800 bg-white dark:bg-[#143a41] shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#006f73]/10 dark:bg-emerald-500/20 flex items-center justify-center text-[#006f73] dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">Completed Tests</p>
                <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{completedAttempts.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 dark:border-slate-800 bg-white dark:bg-[#143a41] shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#006f73]/10 dark:bg-emerald-500/20 flex items-center justify-center text-[#006f73] dark:text-emerald-400 font-bold">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">Certificates Earned</p>
                <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{student?.certificates.length || 0}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
