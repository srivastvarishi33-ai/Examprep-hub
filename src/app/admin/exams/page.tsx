"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Plus, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminExamsPage() {
  const [exams, setExams] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  
  const [newExam, setNewExam] = useState({ examId: "", title: "", description: "", icon: "book" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/exams");
      if (res.ok) {
        const data = await res.json();
        setExams(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/exams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newExam)
      });
      if (res.ok) {
        setIsAdding(false);
        setNewExam({ examId: "", title: "", description: "", icon: "book" });
        fetchExams();
      } else {
        alert("Failed to create exam. Ensure ID is unique.");
      }
    } catch {
      alert("Error creating exam.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Exams</h1>
          <p className="text-gray-500 mt-1">Add or view exam categories.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-5 h-5 mr-2" /> {isAdding ? "Cancel" : "Add New Exam"}
        </Button>
      </div>

      {isAdding && (
        <Card className="border border-blue-100 shadow-md transform transition-all">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 rounded-t-xl">
            <CardTitle className="text-lg text-blue-900">Create New Exam</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Unique Subject/Exam ID (e.g. 'bed')</label>
                  <input required value={newExam.examId} onChange={e => setNewExam({...newExam, examId: e.target.value.toLowerCase()})} className="w-full px-3 py-2 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Display Title (e.g. 'B.Ed Entrance')</label>
                  <input required value={newExam.title} onChange={e => setNewExam({...newExam, title: e.target.value})} className="w-full px-3 py-2 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md outline-none" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <input value={newExam.description} onChange={e => setNewExam({...newExam, description: e.target.value})} className="w-full px-3 py-2 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md outline-none" />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
                  {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />} Save Exam
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      ) : exams.length === 0 ? (
        <Card className="text-center py-16 border-dashed border-2 bg-gray-50/50">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900">No exams configured</h3>
          <p className="text-gray-500 mt-2">Get started by creating your first exam category.</p>
          <Button onClick={() => setIsAdding(true)} className="mt-6 bg-blue-600">
            <Plus className="w-5 h-5 mr-2" /> Add Exam
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exams.map((exam) => (
            <Card key={exam._id} className="hover:shadow-lg transition-all border border-gray-100 group cursor-pointer bg-white">
              <CardContent className="p-6">
                 <div className="flex items-start justify-between">
                   <div className="space-y-1">
                     <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">{exam.title}</h3>
                     <span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded inline-block">ID: {exam.examId}</span>
                     {exam.description && <p className="text-sm text-gray-500 mt-2">{exam.description}</p>}
                   </div>
                   <div className="p-3 bg-blue-50 group-hover:bg-blue-100 transition-colors rounded-xl flex-shrink-0">
                     <BookOpen className="w-6 h-6 text-blue-600" />
                   </div>
                 </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
