import React, { useState } from 'react';
import axios from 'axios';
import { FaCode, FaSpinner, FaPlay, FaLightbulb, FaCheck } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

const CodeHelper = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!code) return;
    
    setLoading(true);
    setAnalysis('');
    try {
      const response = await axios.post('http://localhost:8000/api/code/analyze', {
        code
      });
      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error("Error analyzing code:", error);
      alert("Failed to analyze code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass p-8 rounded-[2.5rem] border border-white/10">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/20">
            <FaCode className="text-white text-2xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">AI Code Helper</h1>
            <p className="text-slate-400">Debug, optimize, and learn from your code</p>
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-medium text-slate-300">Paste your code here</label>
              <span className="text-xs text-slate-500">Supports all major languages</span>
            </div>
            <div className="relative group">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="// Paste your code or errors here..."
                className="w-full h-80 bg-slate-950/80 border border-white/10 rounded-2xl p-6 text-emerald-400 font-mono text-sm placeholder-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all resize-none shadow-inner"
                spellCheck="false"
                required
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40"></div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <FaSpinner className="animate-spin" />
            ) : (
              <>
                <FaPlay className="text-sm group-hover:translate-x-1 transition-transform" />
                Analyze Code
              </>
            )}
          </button>
        </form>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in zoom-in duration-500">
          <div className="lg:col-span-2 glass p-8 rounded-[2.5rem] border border-white/10 min-w-0 overflow-hidden">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="p-2 rounded-lg bg-orange-500/20">
                <FaLightbulb className="text-orange-400" />
              </span>
              AI Insights
            </h2>
            <div className="prose prose-invert max-w-none w-full
              prose-p:text-slate-300 
              prose-headings:text-white 
              prose-strong:text-orange-400 
              prose-pre:bg-slate-950/80 
              prose-pre:border 
              prose-pre:border-white/10
              prose-code:text-emerald-400">
              <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass p-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <FaCheck className="text-green-500" />
                Key Checks
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  Syntax validation
                </li>
                <li className="flex items-center gap-2 text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  Logic verification
                </li>
                <li className="flex items-center gap-2 text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  Optimization tips
                </li>
                <li className="flex items-center gap-2 text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  Security scan
                </li>
              </ul>
            </div>
            
            <div className="p-1 rounded-3xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-white/10">
              <div className="glass p-6 rounded-[1.4rem]">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">Pro Tip</p>
                <p className="text-sm text-slate-300 italic">
                  "Include error messages from your console for even more accurate debugging."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeHelper;
