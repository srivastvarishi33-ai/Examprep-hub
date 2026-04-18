import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: exams, error } = await supabase
      .from('exams')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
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
    
    // Check if examId already exists
    const { data: existing, error: fetchError } = await supabase
      .from('exams')
      .select('exam_id')
      .eq('exam_id', examId)
      .single();

    if (existing) {
      return NextResponse.json({ error: "Exam ID already exists" }, { status: 409 });
    }

    const { data: newExam, error: insertError } = await supabase
      .from('exams')
      .insert([{ exam_id: examId, title, description, icon }])
      .select()
      .single();

    if (insertError) throw insertError;
    return NextResponse.json(newExam, { status: 201 });
  } catch (error) {
    console.error("Exam creation error:", error);
    return NextResponse.json({ error: "Failed to create exam" }, { status: 500 });
  }
}

