import React from 'react';
import { 
  Plus, 
  FileText, 
  BrainCircuit, 
  Calendar, 
  Clock,
  ArrowUpRight,
  Target,
  Code as CodeHelperIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="glass p-6 rounded-3xl border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <span className="text-slate-500 text-sm flex items-center gap-1">
        +12% <ArrowUpRight size={14} />
      </span>
    </div>
    <h3 className="text-2xl font-bold text-white mb-1">{value}</h3>
    <p className="text-slate-400 text-sm font-medium">{label}</p>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold text-white mb-2">Welcome back, Vanshdeep! 👋</h1>
          <p className="text-slate-400 text-lg">Ready to master your studies today?</p>
        </div>
        <Link to="/chat" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-900/20">
          <Plus size={20} />
          Start New Session
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Study Hours" value="24.5h" icon={Clock} color="bg-blue-600" />
        <StatCard label="Quizzes Taken" value="12" icon={BrainCircuit} color="bg-purple-600" />
        <StatCard label="Notes Uploaded" value="48" icon={FileText} color="bg-emerald-600" />
        <StatCard label="Goal Progress" value="82%" icon={Target} color="bg-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-8 rounded-[2rem]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Upcoming Exams</h2>
              <button className="text-primary-500 text-sm font-semibold">View All</button>
            </div>
            <div className="space-y-4">
              {[
                { subject: 'Advanced Mathematics', date: 'May 20', time: '10:00 AM', status: 'High Priority' },
                { subject: 'Operating Systems', date: 'May 24', time: '02:00 PM', status: 'In Progress' },
                { subject: 'Database Systems', date: 'May 28', time: '09:00 AM', status: 'Planned' },
              ].map((exam, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-800/40 border border-slate-700/30 hover:bg-slate-800/60 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-700 flex flex-col items-center justify-center text-[10px] font-bold">
                      <span className="text-primary-400">{exam.date.split(' ')[0]}</span>
                      <span className="text-white text-base leading-tight">{exam.date.split(' ')[1]}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">{exam.subject}</h4>
                      <p className="text-slate-500 text-xs">{exam.time}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    exam.status === 'High Priority' ? 'bg-red-500/10 text-red-500' :
                    exam.status === 'In Progress' ? 'bg-amber-500/10 text-amber-500' :
                    'bg-slate-500/10 text-slate-500'
                  }`}>
                    {exam.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-[2rem] h-full">
            <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 gap-4">
              {[
                { label: 'AI Chat Tutor', icon: BrainCircuit, color: 'text-purple-500', bg: 'bg-purple-500/10', path: '/chat' },
                { label: 'Upload & Summarize', icon: FileText, color: 'text-emerald-500', bg: 'bg-emerald-500/10', path: '/upload' },
                { label: 'Generate Quiz', icon: BrainCircuit, color: 'text-indigo-500', bg: 'bg-indigo-500/10', path: '/quiz' },
                { label: 'Smart Planner', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-500/10', path: '/planner' },
                { label: 'Code Helper', icon: CodeHelperIcon, color: 'text-orange-500', bg: 'bg-orange-500/10', path: '/code' },
              ].map((action, i) => (
                <Link key={i} to={action.path} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/30 hover:border-primary-500/50 transition-all group">
                  <div className={`p-3 rounded-xl ${action.bg} ${action.color}`}>
                    <action.icon size={20} />
                  </div>
                  <span className="text-white font-bold group-hover:text-primary-500 transition-colors">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
