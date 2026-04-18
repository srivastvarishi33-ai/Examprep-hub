"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { BookOpen, Target, BrainCircuit, GraduationCap, CheckCircle2, ChevronRight, Users, Star, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const exams = [
    {
      id: "bed",
      title: "B.Ed Entrance",
      description: "Teaching Aptitude, Logical Reasoning, General Awareness",
      icon: <GraduationCap className="h-8 w-8 text-blue-600" />,
      color: "bg-blue-50 border-blue-100"
    },
    {
      id: "jee",
      title: "JEE Mains & Advanced",
      description: "Physics, Chemistry, Mathematics with PYQs and Mocks",
      icon: <Target className="h-8 w-8 text-red-600" />,
      color: "bg-red-50 border-red-100"
    },
    {
      id: "neet",
      title: "NEET UG",
      description: "Physics, Chemistry, Biology complete syllabus coverage",
      icon: <BrainCircuit className="h-8 w-8 text-green-600" />,
      color: "bg-green-50 border-green-100"
    }
  ];

  const features = [
    {
      title: "Topic-wise Study Material",
      description: "Detailed notes, mind maps, and shortcuts curated by toppers and expert faculty.",
      icon: <BookOpen className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Unlimited Mock Tests",
      description: "Practice with timed mocks that simulate the actual exam environment.",
      icon: <Zap className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "Previous Year Questions",
      description: "Chapter-wise PYQs from the last 15 years with detailed step-by-step solutions.",
      icon: <Target className="h-6 w-6 text-red-500" />
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-100/50 via-[#FFFBF0] to-orange-50/50 py-20 lg:py-32 px-4">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container mx-auto max-w-6xl relative">
          <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
                Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Entrance Exams</span>
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto">
                The ultimate platform for PYQs, topic-wise Notes, Mind Maps, and Quiz generation. Start preparing for your dream college today.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link href="/register" passHref>
                <Button size="lg" className="h-12 px-8 text-base rounded-full shadow-lg hover:shadow-xl transition-all">
                  Get Started Free <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
              <Link href="/exams" passHref>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full border-gray-300 hover:bg-gray-50">
                  Browse Exams
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="pt-10 flex items-center justify-center gap-8 text-sm text-gray-500 font-medium"
            >
              <div className="flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" /> 50k+ Students</div>
              <div className="flex items-center gap-2"><Star className="w-5 h-5 text-yellow-500" /> 4.9/5 Rating</div>
              <div className="hidden sm:flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500" /> Free Resources</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Choose Your Exam Section */}
      <section className="py-20 px-4 bg-[#FFFBF0]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">Choose Your Exam</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Select your target exam to access personalized study materials, mocks, and previous year papers.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {exams.map((exam, i) => (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/exams/${exam.id}`} className="group block h-full">
                  <Card className={`h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 border-transparent group-hover:border-blue-100`}>
                    <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
                      <div className={`p-5 rounded-2xl ${exam.color} group-hover:scale-110 transition-transform duration-300`}>
                        {exam.icon}
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-3">{exam.title}</CardTitle>
                        <p className="text-gray-600 leading-relaxed">{exam.description}</p>
                      </div>
                      <div className="mt-auto pt-4 text-blue-600 font-medium flex items-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                        View Study Material <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-amber-50/30 border-t border-amber-100/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need to succeed</h2>
                <p className="text-lg text-gray-600">We provide a comprehensive ecosystem for entrance exam preparation. Stop juggling multiple apps and books.</p>
              </div>
              <div className="space-y-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{feature.title}</h3>
                      <p className="text-gray-600 mt-1">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl"></div>
                
                {/* Mock UI Elements floating */}
                <div className="relative z-10 w-full h-full flex flex-col gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4 animate-bounce-slow">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">98%</div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Mock Test Score</div>
                      <div className="text-xs text-gray-500">Top 2% in Physics</div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 self-end w-3/4 translate-x-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-semibold">Study Streak</div>
                      <div className="flex text-yellow-500"><Zap className="w-4 h-4 fill-current"/></div>
                    </div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5,6,7].map(i => (
                        <div key={i} className={`h-8 flex-1 rounded-sm ${i > 5 ? 'bg-gray-100' : 'bg-blue-500'}`}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white text-center px-4">
        <div className="container mx-auto max-w-3xl space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold">Ready to start your journey?</h2>
          <p className="text-blue-100 text-lg md:text-xl">Join thousands of students who have cracked their entrance exams with ExamPrep Hub.</p>
          <Link href="/register" passHref>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50 h-14 px-8 text-lg rounded-full">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}


