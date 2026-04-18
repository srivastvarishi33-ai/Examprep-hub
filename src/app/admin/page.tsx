import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Layers, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Users", value: "1,204", icon: <Users className="w-6 h-6 text-blue-600" /> },
    { title: "Total Exams", value: "12", icon: <BookOpen className="w-6 h-6 text-emerald-600" /> },
    { title: "Total Subjects", value: "48", icon: <Layers className="w-6 h-6 text-purple-600" /> },
    { title: "Total Questions", value: "3,400", icon: <HelpCircle className="w-6 h-6 text-orange-600" /> }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Platform Overview</h1>
        <p className="text-gray-500 mt-2 text-lg">Welcome to the ExamPrep Hub Admin Console. Here's what's happening today.</p>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-gray-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-bold text-gray-500 uppercase tracking-wider">{stat.title}</CardTitle>
              <div className="p-2.5 bg-white shadow-sm ring-1 ring-gray-100 rounded-xl">{stat.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black text-gray-900">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          
          <Link href="/admin/exams" className="block p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-900">Manage Exams</p>
                <p className="text-sm text-gray-500">Create or strictly edit exam categories.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </div>
          </Link>

          <Link href="/admin/subjects" className="block p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-900">Manage Subjects</p>
                <p className="text-sm text-gray-500">Configure subjects and upload notes.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </div>
          </Link>
          
          <Link href="/admin/questions" className="block p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-900">Add Questions</p>
                <p className="text-sm text-gray-500">Import MCQs to the platform question bank.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </div>
          </Link>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-gray-900 mb-4">System Alerts</h3>
          <Card className="border border-green-100 bg-green-50/30 shadow-none">
             <CardContent className="p-6">
               <div className="flex items-center space-x-3 text-green-800">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 <p className="font-medium">All systems operational and traffic is stable.</p>
               </div>
             </CardContent>
          </Card>

          <h3 className="text-xl font-bold text-gray-900 mb-4 mt-8">Recent Registrations</h3>
          <Card className="border border-gray-200 shadow-sm">
             <CardContent className="p-0">
               <p className="text-sm text-gray-500 p-8 text-center bg-gray-50/50 rounded-lg border-dashed border-2 m-4 border-gray-200">
                 Real-time user registration logs will appear here.
               </p>
             </CardContent>
          </Card>
        </div>


      </div>
    </div>
  );
}
