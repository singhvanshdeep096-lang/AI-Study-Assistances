import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  FileText, 
  BrainCircuit, 
  Calendar, 
  Code2,
  GraduationCap
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'AI Chat', icon: MessageSquare, path: '/chat' },
    { name: 'Upload Notes', icon: FileText, path: '/upload' },
    { name: 'Quiz Generator', icon: BrainCircuit, path: '/quiz' },
    { name: 'Study Planner', icon: Calendar, path: '/planner' },
    { name: 'Code Helper', icon: Code2, path: '/code' },
  ];

  return (
    <div className="w-64 h-screen glass border-r border-slate-700 flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <GraduationCap className="text-primary-500 w-8 h-8" />
        <h1 className="text-xl font-bold gradient-text">AI Study</h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3 px-4 py-3 text-slate-400">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
            VS
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white text-ellipsis overflow-hidden whitespace-nowrap">Vanshdeep Singh</span>
            <span className="text-xs">Student Pro</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
