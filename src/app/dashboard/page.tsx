"use client";

import { useSession } from "next-auth/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Trophy, Clock, Target, ArrowRight, PlayCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { data: session } = useSession();
  
  const stats = [
    { label: "Exams Tracked", value: "2", icon: <Target className="w-5 h-5 text-blue-500" /> },
    { label: "Quizzes Completed", value: "12", icon: <Trophy className="w-5 h-5 text-yellow-500" /> },
    { label: "Study Hours", value: "48h", icon: <Clock className="w-5 h-5 text-green-500" /> },
    { label: "Chapters Covered", value: "24", icon: <BookOpen className="w-5 h-5 text-purple-500" /> },
  ];

  const recentActivity = [
    { title: "B.Ed Teaching Aptitude Mock Test", score: "45/50", time: "2 hours ago", type: "quiz" },
    { title: "NEET Physics Notes - Kinematics", status: "Read", time: "Yesterday", type: "notes" },
    { title: "JEE Mathematics PYQ 2023", score: "80%", time: "3 days ago", type: "quiz" },
  ];

  const recommendedTopics = [
    { title: "Logical Reasoning Basics", exam: "B.Ed Entrance", color: "bg-blue-100 text-blue-700" },
    { title: "Organic Chemistry Reactions", exam: "NEET UG", color: "bg-green-100 text-green-700" },
    { title: "Calculus Integration", exam: "JEE Mains", color: "bg-red-100 text-red-700" },
  ];

  return (
    <div className="min-h-screen bg-transparent py-8">
      <div className="container mx-auto px-4 max-w-6xl space-y-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {session?.user?.name || "Student"}!
            </h1>
            <p className="text-gray-500 mt-1">Ready to ace your next exam? Here's your progress.</p>
          </div>
          <Link href="/exams" passHref>
            <Button>
              Explore Materials <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className="p-3 bg-gray-50 rounded-full">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <Card className="border-none shadow-sm pb-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${activity.type === 'quiz' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'}`}>
                        {activity.type === 'quiz' ? <Trophy className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{activity.title}</h4>
                        <p className="text-sm text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      {activity.score && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">{activity.score}</span>}
                      {activity.status && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{activity.status}</span>}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Resume Learning */}
            <Card className="border-none shadow-sm bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
              <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Resume B.Ed Prep</h3>
                  <p className="text-blue-100 max-w-md">You left off at "Teaching Aptitude: Child Psychology". Continue your streak!</p>
                </div>
                <Link href="/exams/bed/teaching-aptitude" passHref>
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50">
                    <PlayCircle className="w-5 h-5 mr-2" /> Continue
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            {/* Recommendations */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Recommended for you</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recommendedTopics.map((topic, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className={`text-xs font-medium px-2 py-1 rounded-md inline-block mb-2 ${topic.color}`}>
                      {topic.exam}
                    </div>
                    <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                      {topic.title}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    {i < recommendedTopics.length - 1 && <hr className="mt-4 border-gray-100" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
