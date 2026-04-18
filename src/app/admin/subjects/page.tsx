"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, Plus, Loader2, BookOpen } from "lucide-react";

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  
  const [newSub, setNewSub] = useState({ subjectId: "", examRef: "", name: "", icon: "book" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [subRes, examRes] = await Promise.all([
        fetch("/api/admin/subjects"),
        fetch("/api/admin/exams")
      ]);
      
      if (subRes.ok && examRes.ok) {
        setSubjects(await subRes.json());
        setExams(await examRes.json());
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
      const res = await fetch("/api/admin/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSub)
      });
      if (res.ok) {
        setIsAdding(false);
        setNewSub({ subjectId: "", examRef: "", name: "", icon: "book" });
        fetchData();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to create subject.");
      }
    } catch {
      alert("Error creating subject.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Subjects</h1>
          <p className="text-gray-500 mt-1">Add or view subjects associated with exams.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-blue-600 hover:bg-blue-700 w-auto">
          <Plus className="w-5 h-5 mr-2" /> {isAdding ? "Cancel" : "Add Subject"}
        </Button>
      </div>

      {isAdding && (
        <Card className="border border-blue-100 shadow-md transform transition-all">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 rounded-t-xl">
            <CardTitle className="text-lg text-blue-900">Create New Subject</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Parent Exam</label>
                  <select 
                    required 
                    value={newSub.examRef} 
                    onChange={e => setNewSub({...newSub, examRef: e.target.value})} 
                    className="w-full px-3 py-2 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md outline-none bg-white font-medium"
                  >
                    <option value="" disabled>Select an Exam...</option>
                    {exams.map(exam => (
                      <option key={exam._id} value={exam._id}>{exam.title}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Display Name (e.g. 'Mathematics')</label>
                  <input required value={newSub.name} onChange={e => setNewSub({...newSub, name: e.target.value})} className="w-full px-3 py-2 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md outline-none" placeholder="e.g. Mathematics" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Unique Subject ID (e.g. 'math')</label>
                  <input required value={newSub.subjectId} onChange={e => setNewSub({...newSub, subjectId: e.target.value.toLowerCase()})} className="w-full px-3 py-2 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md outline-none" placeholder="e.g. math" />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
                  {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />} Save Subject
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
      ) : subjects.length === 0 ? (
        <Card className="text-center py-16 border-dashed border-2 bg-gray-50/50">
          <Layers className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900">No subjects configured</h3>
          <p className="text-gray-500 mt-2">Subjects belong to exams. Add your first subject to get started.</p>
          <Button onClick={() => setIsAdding(true)} className="mt-6 bg-blue-600" disabled={exams.length === 0}>
            <Plus className="w-5 h-5 mr-2" /> Add Subject
          </Button>
          {exams.length === 0 && <p className="text-xs text-red-500 mt-2">You must create an Exam first before you can embed subjects within it.</p>}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((sub) => (
            <Card key={sub._id} className="hover:shadow-lg transition-all border border-gray-100 group bg-white">
              <CardContent className="p-6">
                 <div className="flex items-start justify-between">
                   <div className="space-y-1">
                     <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{sub.name}</h3>
                     <span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded inline-block">ID: {sub.subjectId}</span>
                     
                     {sub.examRef && (
                       <div className="mt-3 flex items-center text-xs text-gray-500 bg-gray-50 p-2 rounded-md">
                         <BookOpen className="w-3 h-3 mr-1" />
                         <span>Part of: <strong>{sub.examRef.title}</strong></span>
                       </div>
                     )}
                   </div>
                   <div className="p-3 bg-indigo-50 group-hover:bg-indigo-100 transition-colors rounded-xl flex-shrink-0">
                     <Layers className="w-5 h-5 text-indigo-600" />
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
