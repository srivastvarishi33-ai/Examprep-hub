"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { bedEnglishMock1, QuizQuestion } from "@/lib/data-quiz-english";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RefreshCcw,
  Send,
  Trophy,
  Clock,
  BookOpen,
  Zap,
  Target,
  BarChart3,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const QUESTIONS_PER_QUIZ = 25;
const AUTO_ADVANCE_DELAY = 800;

// ── Fisher-Yates Shuffle ──────────────────────────────────────
function shuffle<T>(array: T[]): T[] {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Difficulty & Topic colors ─────────────────────────────────
const difficultyConfig = {
  Easy: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  Moderate: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-500" },
  Hard: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", dot: "bg-rose-500" },
};

const topicColors: Record<string, string> = {
  Grammar: "bg-blue-100 text-blue-700",
  Vocabulary: "bg-purple-100 text-purple-700",
  Synonyms: "bg-cyan-100 text-cyan-700",
  Antonyms: "bg-pink-100 text-pink-700",
  Idioms: "bg-orange-100 text-orange-700",
  "Sentence Correction": "bg-red-100 text-red-700",
  "Active/Passive Voice": "bg-indigo-100 text-indigo-700",
  "Direct/Indirect Speech": "bg-teal-100 text-teal-700",
  "Fill in the Blanks": "bg-lime-100 text-lime-700",
  Comprehension: "bg-sky-100 text-sky-700",
  "One Word Substitution": "bg-violet-100 text-violet-700",
  "Sentence Rearrangement": "bg-fuchsia-100 text-fuchsia-700",
  Spelling: "bg-yellow-100 text-yellow-800",
  Collocations: "bg-emerald-100 text-emerald-700",
};

function getTopicColor(topic: string) {
  return topicColors[topic] || "bg-gray-100 text-gray-700";
}

// ── Main Component ────────────────────────────────────────────
export default function EnglishMockTest() {
  const [phase, setPhase] = useState<"start" | "active" | "result">("start");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showNavigator, setShowNavigator] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // pick random questions
  const initQuiz = useCallback(() => {
    const shuffled = shuffle(bedEnglishMock1);
    setQuestions(shuffled.slice(0, QUESTIONS_PER_QUIZ));
    setCurrentIdx(0);
    setAnswers({});
    setElapsedSeconds(0);
    setShowNavigator(false);
  }, []);

  // start quiz
  const handleStart = useCallback(() => {
    initQuiz();
    setPhase("active");
  }, [initQuiz]);

  // retake
  const handleRetake = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    initQuiz();
    setPhase("active");
  }, [initQuiz]);

  // timer
  useEffect(() => {
    if (phase === "active") {
      timerRef.current = setInterval(() => setElapsedSeconds((p) => p + 1), 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase]);

  // cleanup auto advance on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // select answer + auto-advance
  const handleSelect = useCallback(
    (option: string) => {
      if (answers[currentIdx] !== undefined) return; // already answered
      const newAnswers = { ...answers, [currentIdx]: option };
      setAnswers(newAnswers);

      // auto-advance after delay (not on last question)
      if (currentIdx < questions.length - 1) {
        autoAdvanceRef.current = setTimeout(() => {
          setCurrentIdx((p) => p + 1);
        }, AUTO_ADVANCE_DELAY);
      }
    },
    [answers, currentIdx, questions.length]
  );

  const handleNext = useCallback(() => {
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    if (currentIdx < questions.length - 1) setCurrentIdx((p) => p + 1);
  }, [currentIdx, questions.length]);

  const handlePrev = useCallback(() => {
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    if (currentIdx > 0) setCurrentIdx((p) => p - 1);
  }, [currentIdx]);

  const handleSubmit = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    setPhase("result");
  }, []);

  const handleJumpTo = useCallback((idx: number) => {
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    setCurrentIdx(idx);
    setShowNavigator(false);
  }, []);

  // ── Score Calculations ──────────────────────────────────────
  const scoreData = useMemo(() => {
    if (phase !== "result") return null;

    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    const topicBreakdown: Record<string, { correct: number; total: number }> = {};
    const diffBreakdown: Record<string, { correct: number; total: number }> = {};

    questions.forEach((q, idx) => {
      // topic
      if (!topicBreakdown[q.topic]) topicBreakdown[q.topic] = { correct: 0, total: 0 };
      topicBreakdown[q.topic].total++;

      // difficulty
      if (!diffBreakdown[q.difficulty]) diffBreakdown[q.difficulty] = { correct: 0, total: 0 };
      diffBreakdown[q.difficulty].total++;

      if (answers[idx] === undefined) {
        unanswered++;
      } else if (answers[idx] === q.answer) {
        correct++;
        topicBreakdown[q.topic].correct++;
        diffBreakdown[q.difficulty].correct++;
      } else {
        incorrect++;
      }
    });

    const percentage = Math.round((correct / questions.length) * 100);

    return { correct, incorrect, unanswered, percentage, topicBreakdown, diffBreakdown };
  }, [phase, questions, answers]);

  // ════════════════════════════════════════════════════════════
  // START SCREEN
  // ════════════════════════════════════════════════════════════
  if (phase === "start") {
    const totalBank = bedEnglishMock1.length;
    const easyCount = bedEnglishMock1.filter((q) => q.difficulty === "Easy").length;
    const modCount = bedEnglishMock1.filter((q) => q.difficulty === "Moderate").length;
    const hardCount = bedEnglishMock1.filter((q) => q.difficulty === "Hard").length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg w-full"
        >
          <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
            {/* Header gradient */}
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-10 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute w-32 h-32 bg-white rounded-full -top-8 -right-8" />
                <div className="absolute w-24 h-24 bg-white rounded-full -bottom-6 -left-6" />
              </div>
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">English Mock Test</h1>
                <p className="text-blue-100 mt-2 text-sm">B.Ed Entrance — Competitive Level</p>
              </div>
            </div>

            <CardContent className="p-8 space-y-6">
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                  <Target className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-blue-900">{QUESTIONS_PER_QUIZ}</p>
                  <p className="text-xs text-blue-600 font-medium">Questions</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <Clock className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-purple-900">~15</p>
                  <p className="text-xs text-purple-600 font-medium">Minutes</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4 text-center">
                  <Zap className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-emerald-900">{totalBank}+</p>
                  <p className="text-xs text-emerald-600 font-medium">Question Bank</p>
                </div>
                <div className="bg-amber-50 rounded-xl p-4 text-center">
                  <Sparkles className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-amber-900">Random</p>
                  <p className="text-xs text-amber-600 font-medium">Every Attempt</p>
                </div>
              </div>

              {/* Difficulty mix */}
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Difficulty Mix</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-emerald-700 font-medium">Easy</span>
                      <span className="text-gray-500">{easyCount}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(easyCount/totalBank)*100}%` }} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-amber-700 font-medium">Medium</span>
                      <span className="text-gray-500">{modCount}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(modCount/totalBank)*100}%` }} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-rose-700 font-medium">Hard</span>
                      <span className="text-gray-500">{hardCount}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: `${(hardCount/totalBank)*100}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Start button */}
              <Button
                onClick={handleStart}
                size="lg"
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-lg shadow-blue-200"
              >
                Start Quiz <ChevronRight className="w-5 h-5 ml-2" />
              </Button>

              <Link href="/exams/bed/english" className="block text-center">
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back to English
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  // ════════════════════════════════════════════════════════════
  // RESULT SCREEN
  // ════════════════════════════════════════════════════════════
  if (phase === "result" && scoreData) {
    const { correct, incorrect, unanswered, percentage, topicBreakdown, diffBreakdown } = scoreData;

    const gradeColor =
      percentage >= 80 ? "from-emerald-500 to-green-500" :
      percentage >= 50 ? "from-blue-500 to-cyan-500" :
      "from-orange-500 to-amber-500";

    const gradeMessage =
      percentage >= 80 ? "Outstanding! 🏆 You're well-prepared!" :
      percentage >= 60 ? "Great effort! 💪 Keep refining your skills." :
      percentage >= 40 ? "Good start! 📚 Focus on weak areas and try again." :
      "Don't give up! 🌱 Review the explanations and retake.";

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
          {/* Score Hero */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
              <div className={`bg-gradient-to-r ${gradeColor} px-8 py-10 text-white text-center relative`}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute w-40 h-40 bg-white rounded-full -top-10 -right-10" />
                  <div className="absolute w-28 h-28 bg-white rounded-full -bottom-8 -left-8" />
                </div>
                <div className="relative">
                  <Trophy className="w-12 h-12 mx-auto mb-3 drop-shadow-md" />
                  <h1 className="text-4xl font-extrabold">{percentage}%</h1>
                  <p className="text-white/90 mt-1 text-sm font-medium">
                    {correct} correct out of {questions.length} questions
                  </p>
                </div>
              </div>

              <CardContent className="p-6 md:p-8 space-y-6">
                {/* Motivational */}
                <div className={`p-4 rounded-xl border text-center ${
                  percentage >= 80 ? "bg-emerald-50 border-emerald-200 text-emerald-800" :
                  percentage >= 50 ? "bg-blue-50 border-blue-200 text-blue-800" :
                  "bg-amber-50 border-amber-200 text-amber-800"
                }`}>
                  <p className="text-base font-medium">{gradeMessage}</p>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-emerald-50 rounded-xl p-4 text-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-emerald-900">{correct}</p>
                    <p className="text-xs text-emerald-600 font-medium">Correct</p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4 text-center">
                    <XCircle className="w-5 h-5 text-red-500 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-red-900">{incorrect}</p>
                    <p className="text-xs text-red-500 font-medium">Incorrect</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <Clock className="w-5 h-5 text-gray-500 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-gray-800">{formatTime(elapsedSeconds)}</p>
                    <p className="text-xs text-gray-500 font-medium">Time Taken</p>
                  </div>
                </div>

                {/* Difficulty Breakdown */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" /> Difficulty Breakdown
                  </h3>
                  <div className="space-y-2">
                    {(["Easy", "Moderate", "Hard"] as const).map((d) => {
                      const data = diffBreakdown[d];
                      if (!data) return null;
                      const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                      const cfg = difficultyConfig[d];
                      return (
                        <div key={d} className={`flex items-center gap-3 p-3 rounded-lg ${cfg.bg}`}>
                          <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                          <span className={`text-sm font-medium ${cfg.text} w-20`}>{d}</span>
                          <div className="flex-1 h-2 rounded-full bg-white/60 overflow-hidden">
                            <div className={`h-full rounded-full ${cfg.dot}`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className={`text-sm font-semibold ${cfg.text} w-20 text-right`}>{data.correct}/{data.total}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Topic Breakdown */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" /> Topic-wise Performance
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {Object.entries(topicBreakdown).map(([topic, data]) => {
                      const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                      return (
                        <div key={topic} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getTopicColor(topic)}`}>{topic}</span>
                          <span className="text-sm font-semibold text-gray-800 ml-auto">{data.correct}/{data.total} ({pct}%)</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    onClick={handleRetake}
                    size="lg"
                    className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-lg shadow-blue-200"
                  >
                    <RefreshCcw className="w-4 h-4 mr-2" /> Retake with New Questions
                  </Button>
                  <Link href="/exams/bed/english" className="flex-1">
                    <Button variant="outline" size="lg" className="w-full h-12 rounded-xl">
                      <ArrowLeft className="w-4 h-4 mr-2" /> Back to English
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Detailed Review */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> Answer Review
            </h2>
            {questions.map((q, idx) => {
              const userAnswer = answers[idx];
              const isCorrect = userAnswer === q.answer;
              const isUnanswered = userAnswer === undefined;

              return (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Card className={`border-l-4 rounded-2xl overflow-hidden ${
                    isCorrect ? "border-l-emerald-500" : isUnanswered ? "border-l-gray-300" : "border-l-red-400"
                  }`}>
                    <div className="p-5 md:p-6">
                      {/* Question header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-gray-400">Q{idx + 1}</span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getTopicColor(q.topic)}`}>{q.topic}</span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${difficultyConfig[q.difficulty].bg} ${difficultyConfig[q.difficulty].text}`}>{q.difficulty}</span>
                        </div>
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        ) : isUnanswered ? (
                          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-1 rounded-full">Skipped</span>
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                        )}
                      </div>

                      {/* Passage */}
                      {q.passage && (
                        <div className="mb-3 p-3 bg-amber-50/60 border border-amber-100 rounded-xl text-sm text-gray-700 italic leading-relaxed">{q.passage}</div>
                      )}

                      {/* Question text */}
                      <p className="text-gray-900 font-medium mb-4 whitespace-pre-line">{q.text}</p>

                      {/* Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                        {q.options.map((opt) => {
                          const isSelected = userAnswer === opt;
                          const isCorrectOpt = q.answer === opt;

                          let cls = "p-3 rounded-lg border text-sm text-gray-600 border-gray-200 bg-white";
                          if (isCorrectOpt) cls = "p-3 rounded-lg border text-sm font-medium border-emerald-400 bg-emerald-50 text-emerald-800";
                          else if (isSelected && !isCorrectOpt) cls = "p-3 rounded-lg border text-sm border-red-300 bg-red-50 text-red-700 line-through opacity-75";

                          return (
                            <div key={opt} className={cls}>
                              {isCorrectOpt && <CheckCircle2 className="w-3.5 h-3.5 inline mr-1.5 text-emerald-500" />}
                              {isSelected && !isCorrectOpt && <XCircle className="w-3.5 h-3.5 inline mr-1.5 text-red-400" />}
                              {opt}
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg text-sm text-blue-900">
                        <span className="font-bold text-xs uppercase tracking-wider text-blue-600 mr-1.5">Explanation:</span>
                        {q.explanation}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Retake */}
          <div className="flex justify-center py-6">
            <Button
              onClick={handleRetake}
              size="lg"
              className="h-12 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-lg"
            >
              <RefreshCcw className="w-4 h-4 mr-2" /> Try Again with New Questions
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ════════════════════════════════════════════════════════════
  // ACTIVE QUIZ SCREEN
  // ════════════════════════════════════════════════════════════
  if (questions.length === 0) return null;

  const currentQ = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;
  const dCfg = difficultyConfig[currentQ.difficulty];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* ── Sticky Top Bar ── */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <Link href="/exams/bed/english">
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 -ml-2 h-8 px-2">
                <ArrowLeft className="w-4 h-4 mr-1" /> Exit
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="font-mono font-semibold">{formatTime(elapsedSeconds)}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowNavigator(!showNavigator)}
                className="text-blue-600 hover:bg-blue-50 h-8 px-2 text-xs font-medium"
              >
                {currentIdx + 1}/{questions.length}
              </Button>
              <Button
                size="sm"
                onClick={handleSubmit}
                className="bg-emerald-600 hover:bg-emerald-700 text-white h-8 px-3 text-xs shadow-sm"
              >
                <Send className="w-3.5 h-3.5 mr-1" /> Submit
              </Button>
            </div>
          </div>
          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* ── Question Navigator Dropdown ── */}
      <AnimatePresence>
        {showNavigator && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[72px] left-0 right-0 z-20 flex justify-center px-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 max-w-md w-full">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Jump to Question ({answeredCount}/{questions.length} answered)
              </p>
              <div className="grid grid-cols-5 gap-2">
                {questions.map((_, i) => {
                  const isAnswered = answers[i] !== undefined;
                  const isCurrent = i === currentIdx;
                  return (
                    <button
                      key={i}
                      onClick={() => handleJumpTo(i)}
                      className={`w-full aspect-square rounded-lg text-sm font-semibold transition-all
                        ${isCurrent ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-300" :
                          isAnswered ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200" :
                          "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Backdrop */}
            <div className="fixed inset-0 -z-10" onClick={() => setShowNavigator(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Question Card ── */}
      <div className="max-w-3xl mx-auto px-4 pt-6 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Card className="border-0 shadow-xl rounded-3xl overflow-hidden">
              {/* Topic & Difficulty bar */}
              <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-3 border-b border-gray-100 flex items-center justify-between">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getTopicColor(currentQ.topic)}`}>
                  {currentQ.topic}
                </span>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${dCfg.dot}`} />
                  <span className={`text-xs font-semibold ${dCfg.text}`}>{currentQ.difficulty}</span>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {/* Question number */}
                <p className="text-sm font-bold text-blue-600 mb-4">Question {currentIdx + 1} of {questions.length}</p>

                {/* Passage */}
                {currentQ.passage && (
                  <div className="mb-6 p-4 bg-amber-50/50 border border-amber-100 rounded-xl text-gray-700 italic text-sm md:text-base leading-relaxed">
                    {currentQ.passage}
                  </div>
                )}

                {/* Question text */}
                <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-8 leading-snug whitespace-pre-line">
                  {currentQ.text}
                </h2>

                {/* Options */}
                <div className="space-y-3">
                  {currentQ.options.map((opt, i) => {
                    const isSelected = answers[currentIdx] === opt;
                    const isAnswered = answers[currentIdx] !== undefined;

                    return (
                      <motion.button
                        key={opt}
                        whileHover={!isAnswered ? { scale: 1.01 } : {}}
                        whileTap={!isAnswered ? { scale: 0.99 } : {}}
                        onClick={() => handleSelect(opt)}
                        disabled={isAnswered}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 flex items-center group
                          ${isSelected
                            ? "border-blue-600 bg-blue-50 text-blue-900 shadow-md"
                            : isAnswered
                              ? "border-gray-100 bg-gray-50 text-gray-400 cursor-default"
                              : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/40 text-gray-700 cursor-pointer"
                          }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 transition-colors text-sm font-semibold
                            ${isSelected
                              ? "border-blue-600 bg-blue-600 text-white"
                              : isAnswered
                                ? "border-gray-200 text-gray-300"
                                : "border-gray-300 text-gray-500 group-hover:border-blue-400 group-hover:text-blue-500"
                            }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </div>
                        <span className="text-base font-medium">{opt}</span>
                        {isSelected && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-auto">
                            <CheckCircle2 className="w-5 h-5 text-blue-600" />
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Fixed Bottom Navigation ── */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-white/80 backdrop-blur-xl border-t border-gray-200/60">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Button
            variant="outline"
            size="lg"
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="w-28 h-11 rounded-xl border-gray-300 text-gray-700 disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Prev
          </Button>

          <span className="text-xs font-medium text-gray-400">
            {answeredCount} of {questions.length} answered
          </span>

          {currentIdx === questions.length - 1 ? (
            <Button
              size="lg"
              onClick={handleSubmit}
              className="w-28 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200"
            >
              Submit <Send className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={handleNext}
              className="w-28 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200"
            >
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
