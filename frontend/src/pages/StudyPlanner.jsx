import React, { useState } from 'react';
import axios from 'axios';
import { FaCalendarAlt, FaSpinner, FaPlus, FaTrash, FaCheckCircle } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

const StudyPlanner = () => {
  const [subjects, setSubjects] = useState(['']);
  const [examDate, setExamDate] = useState('');
  const [hours, setHours] = useState(4);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState('');

  const handleAddSubject = () => {
    setSubjects([...subjects, '']);
  };

  const handleRemoveSubject = (index) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects);
  };

  const handleSubjectChange = (index, value) => {
    const newSubjects = [...subjects];
    newSubjects[index] = value;
    setSubjects(newSubjects);
  };

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    const filteredSubjects = subjects.filter(s => s.trim() !== '');
    if (filteredSubjects.length === 0 || !examDate) return;
    
    setLoading(true);
    setPlan('');
    try {
      const response = await axios.post('http://localhost:8000/api/study/planner', {
        subjects: filteredSubjects,
        exam_date: examDate,
        available_hours: hours
      });
      setPlan(response.data.plan);
    } catch (error) {
      console.error("Error generating plan:", error);
      alert("Failed to generate study plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass p-8 rounded-[2.5rem] border border-white/10">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/20">
            <FaCalendarAlt className="text-white text-2xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Smart Study Planner</h1>
            <p className="text-slate-400">Optimize your revision with AI</p>
          </div>
        </div>

        <form onSubmit={handleGeneratePlan} className="space-y-8">
          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-300 ml-1">Your Subjects</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjects.map((subject, index) => (
                <div key={index} className="relative group">
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => handleSubjectChange(index, e.target.value)}
                    placeholder={`Subject ${index + 1}`}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                    required
                  />
                  {subjects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSubject(index)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <FaTrash size={14} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddSubject}
                className="flex items-center justify-center gap-2 border-2 border-dashed border-white/10 rounded-2xl p-4 text-slate-400 hover:text-white hover:border-white/20 transition-all bg-white/5 hover:bg-white/10"
              >
                <FaPlus size={14} /> Add Subject
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Exam Date</label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all [color-scheme:dark]"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Hours Available Daily</label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={hours}
                  onChange={(e) => setHours(parseInt(e.target.value))}
                  className="flex-1 accent-green-500"
                />
                <span className="w-12 text-center font-bold text-white bg-slate-900/50 border border-white/10 rounded-xl p-2">
                  {hours}h
                </span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <FaSpinner className="animate-spin" />
            ) : (
              <>
                <FaCheckCircle />
                Generate Schedule
              </>
            )}
          </button>
        </form>
      </div>

      {plan && (
        <div className="glass p-8 rounded-[2.5rem] border border-white/10 animate-in zoom-in duration-500">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            </span>
            Your Personalized Study Strategy
          </h2>
          <div className="prose prose-invert max-w-none prose-p:text-slate-300 prose-headings:text-white prose-li:text-slate-300 prose-strong:text-green-400">
            <ReactMarkdown>{plan}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
