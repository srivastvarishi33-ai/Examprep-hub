import { examData } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Book, GraduationCap, Brain, Atom, FlaskConical, Calculator, Leaf, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ReactNode> = {
  "book": <Book className="w-8 h-8 text-blue-600" />,
  "graduation-cap": <GraduationCap className="w-8 h-8 text-blue-500" />,
  "brain": <Brain className="w-8 h-8 text-blue-700" />,
  "atom": <Atom className="w-8 h-8 text-blue-400" />,
  "flask-conical": <FlaskConical className="w-8 h-8 text-blue-500" />,
  "calculator": <Calculator className="w-8 h-8 text-blue-600" />,
  "leaf": <Leaf className="w-8 h-8 text-blue-400" />
};

export default async function ExamPage({ params }: { params: Promise<{ examId: string }> }) {
  const resolvedParams = await params;
  const exam = examData[resolvedParams.examId as keyof typeof examData];

  if (!exam) {
    notFound();
  }

  return (
    <div className="py-8 px-4 w-full">
      <div className="mb-8">
        <Link href="/" passHref>
          <Button variant="ghost" size="sm" className="mb-4 text-black hover:bg-blue-50 hover:text-blue-600">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-black">{exam.title}</h1>
        <p className="text-black/70 mt-2">{exam.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exam.subjects.map((subject) => (
          <Link href={`/exams/${resolvedParams.examId}/${subject.id}`} key={subject.id} className="group">
            <Card className="h-full transition-shadow hover:shadow-md border-transparent hover:border-gray-200">
              <CardContent className="p-6 flex items-center space-x-4">
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg group-hover:scale-110 transition-transform">
                  {iconMap[subject.icon] || <Book className="w-8 h-8 text-blue-400" />}
                </div>
                <div>
                  <CardTitle className="text-lg text-black">{subject.name}</CardTitle>
                  <p className="text-sm text-black/60">View notes, PYQs, and quizzes</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
