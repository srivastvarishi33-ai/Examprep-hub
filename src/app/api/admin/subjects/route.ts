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

    // Join with exams to get the title and exam_id
    const { data: subjects, error } = await supabase
      .from('subjects')
      .select('*, exams(title, exam_id)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    
    // Transform to match the old shape if necessary, though populate usually nests
    // Mongoose populate nests by default: { examRef: { title: '...', examId: '...' } }
    // Supabase nests: { exams: { title: '...', exam_id: '...' } }
    // We'll map 'exams' to 'examRef' to maintain frontend compatibility
    const formattedSubjects = subjects.map(s => ({
      ...s,
      examRef: s.exams
    }));

    return NextResponse.json(formattedSubjects, { status: 200 });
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

    // Check if the subjectId already exists for this specific exam
    const { data: existing, error: fetchError } = await supabase
      .from('subjects')
      .select('id')
      .eq('subject_id', subjectId)
      .eq('exam_id', examRef)
      .single();

    if (existing) {
      return NextResponse.json({ error: "Subject ID already exists for this Exam" }, { status: 409 });
    }

    const { data: newSubject, error: insertError } = await supabase
      .from('subjects')
      .insert([{ subject_id: subjectId, exam_id: examRef, name, icon }])
      .select()
      .single();

    if (insertError) throw insertError;
    return NextResponse.json(newSubject, { status: 201 });
  } catch (error) {
    console.error("Subject creation error:", error);
    return NextResponse.json({ error: "Failed to create subject" }, { status: 500 });
  }
}

