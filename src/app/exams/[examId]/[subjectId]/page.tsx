"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { examData } from "@/lib/data";
import { 
  bedEnglishImportantQuestions, 
  bedHindiImportantQuestions, 
  bedTeachingAptitudeImportantQuestions, 
  bedLogicalReasoningImportantQuestions 
} from "@/lib/data-questions";
import { 
  bedEnglishNotes, 
  bedHindiNotes, 
  bedTeachingAptitudeNotes, 
  bedLogicalReasoningNotes 
} from "@/lib/data-notes";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileText, BrainCircuit, PlayCircle, Trophy, FileQuestion, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function SubjectPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("important");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const examId = params.examId as string;
  const subjectId = params.subjectId as string;
  const exam = examData[examId as keyof typeof examData];
  const subject = exam?.subjects.find((s: any) => s.id === subjectId);

  if (!exam || !subject) {
    return <div className="p-8 text-center text-blue-600 font-medium">Subject not found</div>;
  }

  const getSubjectData = (subId: string) => {
    switch(subId) {
      case 'english': return { notes: bedEnglishNotes, questions: bedEnglishImportantQuestions };
      case 'hindi': return { notes: bedHindiNotes, questions: bedHindiImportantQuestions };
      case 'teaching-aptitude': return { notes: bedTeachingAptitudeNotes, questions: bedTeachingAptitudeImportantQuestions };
      case 'logical-reasoning': return { notes: bedLogicalReasoningNotes, questions: bedLogicalReasoningImportantQuestions };
      default: return { notes: [], questions: [] };
    }
  };
  
  const getSubjectMindMaps = (subId: string) => {
    switch(subId) {
      case 'english': return [
        { title: "English Syllabus Key Concepts", file: "english-mindmap.png" }
      ];
      case 'teaching-aptitude': return [
        { title: "Teaching Aptitude Key Concepts", file: "teaching-aptitude-mindmap.jpeg" }
      ];
      case 'logical-reasoning': return [
        { title: "Reasoning Ability Key Concepts", file: "logical-reasoning-mindmap.png" }
      ];
      default: return [];
    }
  };
  
  const { notes: subjectNotes, questions: subjectQuestions } = getSubjectData(subjectId);
  const subjectMindMaps = getSubjectMindMaps(subjectId);

  const tabs = [
    { id: "important", label: "Important Qs", icon: <FileQuestion className="w-4 h-4" /> },
    { id: "notes", label: "Notes", icon: <FileText className="w-4 h-4" /> },
    { id: "mindmaps", label: "Mind Maps", icon: <BrainCircuit className="w-4 h-4" /> },
    { id: "pyq", label: "PYQs", icon: <Trophy className="w-4 h-4" /> },
    { id: "quiz", label: "Quizzes", icon: <PlayCircle className="w-4 h-4" /> }
  ];

  return (
    <div className="py-8 px-4 w-full">
      <div className="mb-8">
        <Button variant="ghost" size="sm" onClick={() => router.push(`/exams/${examId}`)} className="mb-4 text-black hover:bg-blue-50 hover:text-blue-600">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to {exam.title}
        </Button>
        <h1 className="text-3xl font-bold tracking-tight text-black">{subject.name}</h1>
        <p className="text-black/70 mt-2">Master {subject.name} with our comprehensive resources.</p>
      </div>

      <div className="flex overflow-x-auto border-b border-gray-200 mb-6 pb-px space-x-6 hide-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center space-x-2 pb-3 text-sm font-medium transition-colors relative whitespace-nowrap",
              activeTab === tab.id ? "text-blue-600" : "text-black/60 hover:text-black"
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
              />
            )}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "important" && (
              <div className="space-y-6">
                {examId === "bed" && subjectQuestions && subjectQuestions.length > 0 ? (
                  subjectQuestions.map((section: any, idx: number) => (
                    <Card key={idx}>
                      <CardHeader><CardTitle className="text-lg text-blue-800">{section.category}</CardTitle></CardHeader>
                      <CardContent className="space-y-4">
                        {section.questions.map((q: any, qIdx: number) => {
                          const questionKey = `${idx}-${qIdx}`;
                          const selectedOpt = selectedAnswers[questionKey];
                          const isAnswered = !!selectedOpt;
                          const isCorrect = isAnswered && typeof q.answer === 'string' && typeof selectedOpt === 'string' && q.answer.startsWith(selectedOpt);

                          return (
                            <div key={qIdx} className="p-4 bg-[#FFFBF0] rounded-xl border border-gray-200 shadow-sm transition-all hover:border-blue-200">
                              <p className="font-medium text-gray-900 mb-3 text-base">{qIdx + 1}. {q.text}</p>
                              {'options' in q && q.options && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                                  {q.options.map((opt: string, oIdx: number) => {
                                    const isSelected = selectedOpt === opt;
                                    let baseClasses = "flex items-center space-x-3 text-sm text-gray-700 bg-white p-3 rounded-lg border transition-colors";
                                    let stateClasses = "border-gray-200 hover:bg-blue-50 cursor-pointer";
                                    if (isAnswered) {
                                      const isThisCorrect = typeof q.answer === 'string' && q.answer.startsWith(opt);
                                      if (isThisCorrect) {
                                        stateClasses = "border-emerald-500 bg-emerald-50 text-emerald-900 cursor-default";
                                      } else if (isSelected) {
                                        stateClasses = "border-red-500 bg-red-50 text-red-900 cursor-default";
                                      } else {
                                        stateClasses = "border-gray-200 opacity-60 cursor-default";
                                      }
                                    }
                                    
                                    return (
                                      <div 
                                        key={oIdx} 
                                        className={cn(baseClasses, stateClasses)}
                                        onClick={() => {
                                          if (!isAnswered) {
                                            setSelectedAnswers(prev => ({ ...prev, [questionKey]: opt }))
                                          }
                                        }}
                                      >
                                        <span className={cn("font-bold w-6 h-6 flex items-center justify-center rounded-full text-xs", 
                                          isAnswered ? (
                                            (typeof q.answer === 'string' && q.answer.startsWith(opt)) ? "bg-emerald-200 text-emerald-800" :
                                            isSelected ? "bg-red-200 text-red-800" : "bg-gray-100 text-gray-500"
                                          ) : "text-blue-600 bg-blue-100"
                                        )}>{String.fromCharCode(65 + oIdx)}</span>
                                        <span>{opt}</span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                              {!('options' in q && q.options) && !isAnswered && (
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="mt-3 text-blue-600 hover:bg-blue-50 border-blue-200"
                                  onClick={() => setSelectedAnswers(prev => ({ ...prev, [questionKey]: 'revealed' }))}
                                >
                                  Show Answer
                                </Button>
                              )}
                              {'answer' in q && q.answer && isAnswered && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 text-sm text-gray-800 bg-blue-50/50 p-4 rounded-lg border border-blue-100 overflow-hidden">
                                  <div className="flex items-start">
                                    {('options' in q && q.options) ? (
                                      isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-2 shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 text-red-600 mr-2 shrink-0 mt-0.5" />
                                    ) : (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                                    )}
                                    <div>
                                      <div className="font-semibold mb-1 uppercase text-xs tracking-wider text-blue-800">Correct Answer:</div>
                                      <div>{q.answer as string}</div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          );
                        })}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Chapter 1: Basics</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-blue-50/50 rounded-lg">
                        <p className="font-medium text-black">Q: What is the primary focus of this chapter?</p>
                        <p className="text-sm text-black/70 mt-2">A: The fundamental concepts and their applications.</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
            
            {activeTab === "notes" && (
              <div className="space-y-6">
                {examId === "bed" && subjectNotes && subjectNotes.length > 0 ? (
                  <div className="space-y-6">
                    <div className="flex justify-end gap-3 p-2 border-b border-blue-100 mb-4 bg-white sticky top-0 z-10 hidden sm:flex rounder-lg shadow-sm">
                      <Link href={`/notes/${subjectId}.pdf`} target="_blank" passHref>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-all">
                          <FileText className="w-4 h-4 mr-2" /> {subject.name} Notes PDF
                        </Button>
                      </Link>
                    </div>
                    {subjectNotes.map((note: any, idx: number) => (
                      <Card key={idx} className="border border-blue-100 shadow-sm hover:shadow-md transition-all">
                        <CardHeader className="bg-blue-50/50 pb-4 border-b border-blue-100 rounded-t-xl">
                          <CardTitle className="text-xl text-blue-900">{note.title}</CardTitle>
                          {note.description && <p className="text-sm text-gray-700 mt-2">{note.description}</p>}
                        </CardHeader>
                        {note.points.length > 0 && (
                          <CardContent className="pt-4 space-y-3">
                            {note.points.map((pt: any, pIdx: number) => {
                              const labelLower = pt.label.toLowerCase();
                              const isPositive = labelLower.includes('good') || labelLower.includes('best') || labelLower.includes('high') || labelLower.includes('ideal');
                              const isNegative = labelLower.includes('poor') || labelLower.includes('low') || labelLower.includes('authoritarian');
                              
                              return (
                                <div key={pIdx} className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                                  <div className="mr-4 mt-0.5 flex-shrink-0">
                                    {isPositive ? (
                                      <div className="bg-emerald-100 p-2 rounded-full shadow-sm"><CheckCircle2 className="w-5 h-5 text-emerald-600" /></div>
                                    ) : isNegative ? (
                                      <div className="bg-red-100 p-2 rounded-full shadow-sm"><AlertCircle className="w-5 h-5 text-red-600" /></div>
                                    ) : (
                                      <div className="bg-indigo-100 p-2 rounded-full shadow-sm"><FileText className="w-5 h-5 text-indigo-600" /></div>
                                    )}
                                  </div>
                                  <div>
                                    <span className={cn(
                                      "inline-block px-2 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2",
                                      isPositive ? "bg-emerald-100 text-emerald-800" :
                                      isNegative ? "bg-red-100 text-red-800" :
                                      "bg-indigo-100 text-indigo-800"
                                    )}>
                                      {pt.label}
                                    </span>
                                    <p className="text-gray-700 leading-relaxed text-sm md:text-base">{pt.text}</p>
                                  </div>
                                </div>
                              );
                            })}
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3].map(i => (
                      <Card key={i}>
                        <CardContent className="p-4 flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <FileText className="text-blue-500 w-8 h-8" />
                            <div>
                              <p className="font-semibold text-black">Topic Notes {i}</p>
                              <p className="text-xs text-black/60">PDF Document • 2.4 MB</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Download</Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "quiz" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 bg-blue-100/50 rounded-full flex items-center justify-center">
                      <PlayCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-black">Mock Test 1</h3>
                      <p className="text-sm text-black/60 mt-1">Mock Quiz for {subject.name} • Based on Exam Pattern</p>
                    </div>
                    <Link href={`/quiz/${subjectId}/mock-1`} passHref>
                      <Button className="w-full">
                        Start Quiz
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "pyq" && (
              <div className="space-y-6">
                {examId === "bed" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { year: "2025", file: "2025-pyq.pdf" },
                      { year: "2023", file: "2023-pyq.pdf" },
                      { year: "2022", file: "2022-pyq.pdf" },
                      { year: "2019", file: "2019-pyq.pdf" }
                    ].map((pyq) => (
                      <Card key={pyq.year} className="border border-blue-100 hover:border-blue-300 transition-colors">
                        <CardContent className="p-5 flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                              <Trophy className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 text-lg">{pyq.year} Previous Year Paper</p>
                              <p className="text-sm text-gray-500">PDF Document</p>
                            </div>
                          </div>
                          <Link href={`/pyq/${subjectId}/${pyq.file}`} target="_blank" passHref>
                            <Button variant="outline" size="sm" className="text-blue-600 border-blue-200 hover:bg-blue-50">
                              Download
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 border border-blue-100">
                      <Trophy className="w-8 h-8 text-blue-300" />
                    </div>
                    <h3 className="text-lg font-medium text-black">Coming Soon</h3>
                    <p className="text-black/60 mt-1">We are actively adding more PYQs here.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "mindmaps" && (
              <div className="space-y-6">
                {subjectMindMaps.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {subjectMindMaps.map((map, idx) => (
                      <Card key={idx} className="border border-blue-100 hover:border-blue-400 transition-all overflow-hidden group shadow-sm hover:shadow-md">
                        <div className="h-40 bg-blue-50 flex items-center justify-center relative overflow-hidden">
                           <img 
                             src={`/mindmaps/${subjectId}/${map.file}`} 
                             alt={map.title} 
                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                             onError={(e) => {
                               e.currentTarget.style.display = 'none';
                               e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                             }}
                           />
                           <div className="fallback-icon hidden absolute inset-0 flex items-center justify-center bg-blue-50">
                             <BrainCircuit className="w-16 h-16 text-blue-200 group-hover:scale-110 transition-transform duration-500" />
                           </div>
                           <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none"></div>
                           <div className="absolute bottom-2 right-3 text-xs font-semibold text-blue-800 bg-white/80 px-2 py-1 rounded backdrop-blur-sm pointer-events-none">Image Map</div>
                        </div>
                        <CardContent className="p-5 flex flex-col justify-between bg-white space-y-4">
                          <div>
                            <p className="font-semibold text-gray-900 text-lg line-clamp-1">{map.title}</p>
                            <p className="text-sm text-gray-500 mt-1">Visual Study Guide</p>
                          </div>
                          <a href={`/mindmaps/${subjectId}/${map.file}`} download target="_blank" rel="noopener noreferrer" className="w-full">
                            <Button variant="outline" className="w-full bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white border-none transition-colors">
                              Download High-Res
                            </Button>
                          </a>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 border border-blue-100">
                      <BrainCircuit className="w-8 h-8 text-blue-300" />
                    </div>
                    <h3 className="text-lg font-medium text-black">Coming Soon</h3>
                    <p className="text-black/60 mt-1">We are actively adding mind maps for this subject.</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
