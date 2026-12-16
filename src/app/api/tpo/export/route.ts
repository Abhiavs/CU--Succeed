import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "TPO") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const tpoEmail = session.user.email || "";
    const collegeName = session.user.collegeName || "";
    const emailDomain = tpoEmail.split("@")[1] || "";

    const students = await prisma.user.findMany({
      where: {
        role: "STUDENT",
        OR: [
          collegeName ? { collegeName: { contains: collegeName, mode: "insensitive" } } : {},
          emailDomain ? { email: { endsWith: `@${emailDomain}` } } : {},
        ],
      },
      include: {
        attempts: {
          include: { assessment: true },
        },
        wheelScores: true,
      },
    });

    const rows: any[] = [];

    students.forEach((st) => {
      const psychAttempt = st.attempts.find((a) => a.category === "PSYCHOMETRIC" || a.assessment?.type === "PSYCHOMETRIC");
      const postAttempt = st.attempts.find((a) => a.assessment?.type === "POST_TEST" || a.assessment?.type === "APTITUDE");
      const preWheel = st.wheelScores.find((w) => w.type === "PRE");
      const postWheel = st.wheelScores.find((w) => w.type === "POST");

      rows.push({
        "Student Name": st.name,
        "Email": st.email,
        "Roll Number": st.rollNumber || "N/A",
        "Branch": st.branch || "N/A",
        "Batch": st.batch || "N/A",
        "College": st.collegeName || collegeName || "N/A",
        "Psychometric Score (%)": psychAttempt?.score ? Math.min(Number(psychAttempt.score), 100) : 0,
        "Pre-Wheel Avg (1-10)": preWheel ? preWheel.averageScore : 0,
        "Post-Test Score (%)": postAttempt?.score ? Math.min(Number(postAttempt.score), 100) : 0,
        "Post-Wheel Avg (1-10)": postWheel ? postWheel.averageScore : 0,
      });
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TPO Students Report");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="TPO_Students_Report_${Date.now()}.xlsx"`,
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    });
  } catch (error) {
    console.error("TPO export error:", error);
    return NextResponse.json({ error: "Failed to export student data." }, { status: 500 });
  }
}
