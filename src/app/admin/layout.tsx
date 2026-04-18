import Link from "next/link";
import { LayoutDashboard, BookOpen, Layers, HelpCircle, Users } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { name: "Dashboard", href: "/admin", icon: <LayoutDashboard className="w-5 h-5 mr-3" /> },
    { name: "Exams", href: "/admin/exams", icon: <BookOpen className="w-5 h-5 mr-3" /> },
    { name: "Subjects", href: "/admin/subjects", icon: <Layers className="w-5 h-5 mr-3" /> },
    { name: "Questions", href: "/admin/questions", icon: <HelpCircle className="w-5 h-5 mr-3" /> },
    { name: "Users", href: "/admin/users", icon: <Users className="w-5 h-5 mr-3" /> },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-white w-full border-t">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-gray-50/50 flex flex-col hidden md:block shrink-0">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Admin Console</h2>
        </div>
        <nav className="flex-1 px-4 space-y-1.5 mt-2">
          {navItems.map((item) => (
             <Link key={item.name} href={item.href} className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-100 hover:text-blue-700 font-medium rounded-lg transition-all duration-200">
               {item.icon}
               <span>{item.name}</span>
             </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-white overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
