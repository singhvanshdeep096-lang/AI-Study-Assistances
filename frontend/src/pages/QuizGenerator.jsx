import React, { useState } from 'react';
import axios from 'axios';
import { FaGraduationCap, FaSpinner, FaMagic, FaCheckCircle, FaChevronDown, FaChevronUp, FaQuestionCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const QuizCard = ({ q, index }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass p-8 rounded-[2rem] border border-white/10 hover:border-purple-500/30 transition-all shadow-xl space-y-6 overflow-hidden break-words"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex gap-4">
          <span className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold shrink-0">
            {index + 1}
          </span>
          <h3 className="text-xl font-bold text-white leading-tight mt-1">{q.question}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          q.type === 'MCQ' ? 'bg-blue-500/10 text-blue-400' : 'bg-indigo-500/10 text-indigo-400'
        }`}>
          {q.type}
        </span>
      </div>

      {q.options && q.options.length > 0 && (
        <div className="grid grid-cols-1 gap-3 pl-14">
          {q.options.map((option, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 text-slate-300 text-sm hover:bg-slate-800 transition-colors">
              {option}
            </div>
          ))}
        </div>
      )}

      <div className="pl-14 pt-4">
        <button 
          onClick={() => setShowAnswer(!showAnswer)}
          className="flex items-center gap-2 text-sm font-bold text-purple-400 hover:text-purple-300 transition-colors"
        >
          {showAnswer ? <FaChevronUp /> : <FaChevronDown />}
          {showAnswer ? 'Hide Answer' : 'Reveal Answer & Explanation'}
        </button>

        <AnimatePresence>
          {showAnswer && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 p-6 rounded-3xl bg-green-500/5 border border-green-500/20 space-y-3">
                <div className="flex items-center gap-2 text-green-400 font-bold">
                  <FaCheckCircle />
                  Correct Answer: {q.answer}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  <span className="text-white font-semibold">Explanation:</span> {q.explanation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const QuizGenerator = () => {
  const [topic, setTopic] = useState('');
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [quizData, setQuizData] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic) return;
    
    setLoading(true);
    setQuizData(null);
    try {
      const response = await axios.post('http://localhost:8000/api/quiz/generate', {
        topic,
        num_questions: numQuestions,
        difficulty
      });
      setQuizData(response.data.quiz);
    } catch (error) {
      console.error("Error generating quiz:", error);
      alert("Failed to generate quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass p-10 rounded-[3rem] border border-white/10 shadow-2xl bg-gradient-to-br from-purple-900/5 to-transparent">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-xl shadow-purple-500/20">
            <FaGraduationCap className="text-white text-3xl" />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">AI Quiz Generator</h1>
            <p className="text-slate-400 text-lg">Turn any topic into an interactive challenge</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-300 ml-1">Topic or Notes</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="What do you want to be tested on?"
                className="w-full h-40 bg-slate-950/50 border border-white/10 rounded-[2rem] p-6 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none shadow-inner"
                required
              />
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-300 ml-1">Number of Questions</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                    className="flex-1 accent-purple-500"
                  />
                  <span className="w-12 h-12 flex items-center justify-center font-bold text-white bg-slate-900 border border-white/10 rounded-2xl">
                    {numQuestions}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-300 ml-1">Difficulty Level</label>
                <div className="grid grid-cols-3 gap-3">
                  {['easy', 'medium', 'hard'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      className={`py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all border ${
                        difficulty === level 
                          ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-900/40' 
                          : 'bg-slate-900/50 border-white/5 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-[2rem] transition-all shadow-2xl shadow-purple-600/20 flex items-center justify-center gap-3 disabled:opacity-50 group active:scale-95"
          >
            {loading ? (
              <FaSpinner className="animate-spin text-xl" />
            ) : (
              <>
                <FaMagic className="text-xl group-hover:rotate-12 transition-transform" />
                Generate Master Quiz
              </>
            )}
          </button>
        </form>
      </div>

      {quizData && Array.isArray(quizData) && (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <FaQuestionCircle className="text-purple-500" />
              Interactive Quiz
            </h2>
            <span className="text-sm text-slate-500">{quizData.length} Questions Generated</span>
          </div>
          <div className="space-y-6">
            {quizData.map((q, index) => (
              <QuizCard key={index} q={q} index={index} />
            ))}
          </div>
        </div>
      )}

      {quizData && !Array.isArray(quizData) && (
        <div className="glass p-10 rounded-[3rem] border border-white/10 overflow-hidden break-words">
          <p className="text-white whitespace-pre-wrap">{quizData}</p>
        </div>
      )}
    </div>
  );
};

export default QuizGenerator;
