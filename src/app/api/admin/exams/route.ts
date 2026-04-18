import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Exam from "@/models/Exam";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const exams = await Exam.find().sort({ createdAt: -1 });
    return NextResponse.json(exams, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch exams" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { examId, title, description, icon } = await request.json();

    if (!examId || !title) {
      return NextResponse.json({ error: "Exam ID and Title are required" }, { status: 400 });
    }

    await connectDB();
    
    const existing = await Exam.findOne({ examId });
    if (existing) {
      return NextResponse.json({ error: "Exam ID already exists" }, { status: 409 });
    }

    const newExam = await Exam.create({ examId, title, description, icon });
    return NextResponse.json(newExam, { status: 201 });
  } catch (error) {
    console.error("Exam creation error:", error);
    return NextResponse.json({ error: "Failed to create exam" }, { status: 500 });
  }
}
