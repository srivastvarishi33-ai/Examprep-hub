import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Subject from "@/models/Subject";
import Exam from "@/models/Exam";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    // Pre-load exam schema
    await Exam.findOne();
    
    // Populate the examRef to get the exam title
    const subjects = await Subject.find().populate('examRef', 'title examId').sort({ createdAt: -1 });
    return NextResponse.json(subjects, { status: 200 });
  } catch (error) {
    console.error("Fetch Subjects Error: ", error);
    return NextResponse.json({ error: "Failed to fetch subjects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { subjectId, examRef, name, icon } = await request.json();

    if (!subjectId || !examRef || !name) {
      return NextResponse.json({ error: "Subject ID, Exam, and Name are required" }, { status: 400 });
    }

    await connectDB();
    
    // Check if the subjectId already exists for this specific exam
    const existing = await Subject.findOne({ subjectId, examRef });
    if (existing) {
      return NextResponse.json({ error: "Subject ID already exists for this Exam" }, { status: 409 });
    }

    const newSubject = await Subject.create({ subjectId, examRef, name, icon });
    return NextResponse.json(newSubject, { status: 201 });
  } catch (error) {
    console.error("Subject creation error:", error);
    return NextResponse.json({ error: "Failed to create subject" }, { status: 500 });
  }
}
