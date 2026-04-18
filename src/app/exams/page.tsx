import Link from "next/link";
import { examData } from "@/lib/data";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Book, GraduationCap, Brain, Atom, FlaskConical, Calculator, Leaf, ArrowLeft, Target } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "bed": <GraduationCap className="h-8 w-8 text-blue-600" />,
  "jee": <Target className="h-8 w-8 text-blue-500" />,
  "neet": <Brain className="h-8 w-8 text-blue-700" />
};

export default function ExamsIndexPage() {
  const exams = Object.entries(examData).map(([id, data]) => ({ id, ...data }));

  return (
    <div className="py-12 px-4 w-full max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-black">All Entrance Exams</h1>
        <p className="mt-2 text-lg text-black/70">Select your target exam to begin your preparation journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map((exam) => (
          <Link href={`/exams/${exam.id}`} key={exam.id} className="group">
            <Card className="h-full transition-shadow hover:shadow-md border-transparent hover:border-gray-200">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-full group-hover:scale-110 transition-transform">
                  {iconMap[exam.id] || <Book className="w-8 h-8 text-blue-400" />}
                </div>
                <CardTitle className="text-xl text-black">{exam.title}</CardTitle>
                <p className="text-sm text-black/70">{exam.description}</p>
                <p className="text-sm font-bold text-blue-600 mt-2">{exam.subjects.length} Subjects</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
