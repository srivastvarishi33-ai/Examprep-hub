"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Timer, CheckCircle2, XCircle, ArrowLeft, Trophy } from "lucide-react";
import { motion } from "framer-motion";

// Dummy quiz data
const quizData = {
  id: "mock-1",
  title: "Mock Test 1: Fundamentals",
  duration: 60 * 5, // 5 minutes for demo
  questions: [
    {
      id: "q1",
      text: "Which of the following is considered the primary goal of education?",
      options: ["Memorization of facts", "Holistic development of a child", "Securing a job", "Passing examinations"],
      correct: 1,
      explanation: "Education aims at the all-round development of a child—physical, mental, social, and emotional."
    },
    {
      id: "q2",
      text: "According to Piaget, the 'Concrete Operational Stage' occurs during:",
      options: ["0-2 years", "2-7 years", "7-11 years", "12-15 years"],
      correct: 2,
      explanation: "The Concrete Operational Stage (7-11 years) is characterized by logical thought but mostly in relation to concrete objects."
    },
    {
      id: "q3",
      text: "What is the SI unit of electric current?",
      options: ["Volt", "Ohm", "Ampere", "Watt"],
      correct: 2,
      explanation: "The SI unit of electric current is Ampere (A)."
    }
  ]
};

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const quizId = params.quizId as string;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(quizData.duration);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) {
      if (!isSubmitted) handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleOptionSelect = (qId: string, optIndex: number) => {
    if (isSubmitted) return;
    setSelectedOptions(prev => ({ ...prev, [qId]: optIndex }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    let currentScore = 0;
    quizData.questions.forEach((q) => {
      if (selectedOptions[q.id] === q.correct) {
        currentScore++;
      }
    });
    setScore(currentScore);
  };

  if (isSubmitted) {
    return (
      <div className="py-12 px-4 max-w-4xl mx-auto space-y-8">
        <Card className="border-t-4 border-t-blue-500">
          <CardContent className="pt-8 text-center space-y-4">
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
            <h1 className="text-3xl font-bold">Quiz Completed!</h1>
            <p className="text-xl text-gray-600">You scored {score} out of {quizData.questions.length}</p>
            
            <div className={`mt-4 p-4 mx-auto max-w-2xl rounded-xl border-2 ${
              score <= 15 ? 'bg-orange-50 border-orange-200 text-orange-800' :
              score <= 30 ? 'bg-blue-50 border-blue-200 text-blue-800' :
              'bg-green-50 border-green-200 text-green-800'
            }`}>
              <p className="text-lg font-medium">
                {score <= 15 ? "Good start! Don’t lose confidence—focus on basics and you’ll improve a lot next time." : 
                 score <= 30 ? "Nice effort! You’re improving—keep practicing and aim even higher." : 
                 "Great job! You’re close to the top—just refine and push a little more."}
              </p>
            </div>

            <div className="flex justify-center gap-4 pt-4">
              <Button onClick={() => router.push("/exams")}>Explore More Quizzes</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Review Answers</h2>
          {quizData.questions.map((q, index) => {
            const isCorrect = selectedOptions[q.id] === q.correct;
            const notAnswered = selectedOptions[q.id] === undefined;
            return (
              <Card key={q.id} className={`overflow-hidden ${isCorrect ? "border-green-500" : notAnswered ? "border-gray-300" : "border-red-500"} border-2`}>
                <CardHeader className="bg-blue-50 border-b border-blue-100 p-6">
                  <CardTitle className="text-xl flex justify-between items-center text-black">
                    <div className="flex-1">
                      <span className="text-blue-700 mr-2 font-bold">Q{index + 1}.</span> 
                      {q.text}
                    </div>
                    {isCorrect ? <CheckCircle2 className="text-green-600 ml-4 flex-shrink-0" /> : <XCircle className="text-red-500 ml-4 flex-shrink-0" />}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {q.options.map((opt, i) => {
                      const isSelected = selectedOptions[q.id] === i;
                      const isActualCorrect = q.correct === i;
                      let bgClass = "bg-gray-50 text-gray-700";
                      
                      if (isActualCorrect) bgClass = "bg-green-100 text-green-800 border-green-200 border";
                      else if (isSelected && !isActualCorrect) bgClass = "bg-red-100 text-red-800 border-red-200 border";

                      return (
                        <div key={i} className={`p-3 rounded-lg flex items-center justify-between ${bgClass}`}>
                          <span>{opt}</span>
                          {isActualCorrect && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                          {isSelected && !isActualCorrect && <XCircle className="w-4 h-4 text-red-600" />}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 text-blue-900 rounded-lg text-sm">
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  const question = quizData.questions[currentQuestion];

  return (
    <div className="py-8 px-4 w-full max-w-4xl mx-auto min-h-[calc(100vh-10rem)] flex flex-col">
      <div className="flex items-center justify-between mb-8 bg-white p-4 rounded-xl border shadow-sm sticky top-20 z-10">
        <div>
          <h1 className="text-xl font-bold text-gray-900">{quizData.title}</h1>
          <p className="text-sm text-gray-500">Question {currentQuestion + 1} of {quizData.questions.length}</p>
        </div>
        <div className={`flex items-center space-x-2 font-mono text-lg font-bold px-4 py-2 rounded-lg ${timeLeft < 60 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-800'}`}>
          <Timer className="w-5 h-5" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1"
      >
        <Card className="border-none shadow-xl bg-white rounded-3xl p-6 md:p-8">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-2xl md:text-3xl leading-relaxed text-black font-semibold">
              <span className="text-blue-600 font-bold mr-3">Q{currentQuestion + 1}.</span>
              <span className="text-blue-900">{question.text}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="px-0 mt-6 space-y-3">
            {question.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOptionSelect(question.id, i)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedOptions[question.id] === i
                    ? "border-blue-600 bg-blue-50 text-blue-900 font-medium shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 text-gray-700"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-sm ${
                    selectedOptions[question.id] === i ? "border-blue-600 bg-blue-600 text-white" : "border-gray-300"
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span>{opt}</span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      <div className="flex items-center justify-between mt-auto pt-8 border-t">
        <Button
          variant="outline"
          disabled={currentQuestion === 0}
          onClick={() => setCurrentQuestion(p => p - 1)}
        >
          Previous
        </Button>
        {currentQuestion === quizData.questions.length - 1 ? (
          <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">Submit Quiz</Button>
        ) : (
          <Button onClick={() => setCurrentQuestion(p => p + 1)}>
            Next <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
          </Button>
        )}
      </div>
    </div>
  );
}
