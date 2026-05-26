import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Loader2, Sparkles, X, ArrowRight } from 'lucide-react';
import { notesService } from '../services/api';
import ReactMarkdown from 'react-markdown';

const UploadNotes = () => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [summary, setSummary] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      const response = await notesService.uploadFile(file);
      setExtractedText(response.data.full_text);
    } catch (error) {
      alert("Error uploading file. Make sure the backend is running.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSummarize = async () => {
    if (!extractedText) return;
    setIsSummarizing(true);
    try {
      const response = await notesService.summarize(extractedText);
      setSummary(response.data.summary);
    } catch (error) {
      alert("Error generating summary");
    } finally {
      setIsSummarizing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setExtractedText('');
    setSummary('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Notes & PDF Assistant</h1>
          <p className="text-slate-400 text-lg">Harness AI to synthesize and master your study materials.</p>
        </div>
        {(extractedText || summary) && (
          <button 
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
          >
            <X size={18} /> Reset
          </button>
        )}
      </div>

      {!extractedText ? (
        <div className="glass p-16 rounded-[3rem] flex flex-col items-center border-2 border-dashed border-white/10 hover:border-primary-500/50 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          
          <div className="w-24 h-24 bg-primary-600/10 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-primary-900/10">
            <Upload className="text-primary-500 w-12 h-12" />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-3">Upload Your Study Material</h2>
          <p className="text-slate-400 mb-10 text-center max-w-md leading-relaxed">
            Upload your lecture notes, textbook chapters, or assignments. Our AI will extract and analyze the content for you.
          </p>
          
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".pdf"
            onChange={handleFileChange}
          />
          
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <label
              htmlFor="file-upload"
              className="flex-1 flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-700 text-white px-8 py-4 rounded-2xl font-bold cursor-pointer transition-all border border-white/5"
            >
              <FileText size={18} className="text-slate-400" />
              {file ? (file.name.length > 20 ? file.name.substring(0, 17) + '...' : file.name) : 'Choose PDF'}
            </label>
            <button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className="flex-1 bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 disabled:opacity-50 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-primary-900/20 active:scale-95"
            >
              {isUploading ? <Loader2 className="animate-spin" /> : <ArrowRight size={18} />}
              {isUploading ? 'Extracting...' : 'Analyze Now'}
            </button>
          </div>
          
          <div className="mt-8 flex items-center gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-500" /> Fast Extraction</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-500" /> AI-Powered</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-emerald-500" /> Secure Storage</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in zoom-in duration-500">
          {/* Extracted Text Side */}
          <div className="glass p-8 rounded-[2.5rem] h-[700px] flex flex-col border border-white/10 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-700/50">
                  <FileText className="text-primary-400 w-5 h-5" />
                </div>
                <h3 className="text-white font-bold text-lg">Content Preview</h3>
              </div>
              <span className="bg-slate-900/80 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 border border-white/5 uppercase tracking-wider">
                {extractedText.length.toLocaleString()} chars
              </span>
            </div>
            <div className="flex-1 bg-slate-950/40 rounded-3xl p-8 overflow-y-auto border border-white/5 text-slate-400 text-sm leading-relaxed custom-scrollbar shadow-inner">
              {extractedText}
            </div>
          </div>

          {/* AI Summary Side */}
          <div className="glass p-8 rounded-[2.5rem] h-[700px] flex flex-col border border-white/10 shadow-xl bg-gradient-to-br from-primary-900/5 to-transparent">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10">
                  <Sparkles className="text-amber-500 w-5 h-5" />
                </div>
                <h3 className="text-white font-bold text-lg">AI Summary</h3>
              </div>
              {!summary && (
                <button
                  onClick={handleSummarize}
                  disabled={isSummarizing}
                  className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-900/20 active:scale-95"
                >
                  {isSummarizing ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles size={16} />}
                  {isSummarizing ? 'Generating...' : 'Summarize'}
                </button>
              )}
            </div>
            
            <div className="flex-1 bg-slate-800/20 rounded-3xl p-8 overflow-y-auto border border-white/10 text-slate-200 leading-relaxed custom-scrollbar shadow-inner">
              {isSummarizing ? (
                <div className="flex flex-col items-center justify-center h-full gap-6">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin"></div>
                    <Sparkles className="absolute inset-0 m-auto text-primary-500 animate-pulse" size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold mb-1">Synthesizing Notes</p>
                    <p className="text-slate-500 text-sm">Our AI is distilling key concepts...</p>
                  </div>
                </div>
              ) : summary ? (
                <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-white prose-li:text-slate-300 prose-strong:text-primary-400 max-w-none">
                  <ReactMarkdown>{summary}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
                  <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center border border-white/5">
                    <Sparkles className="w-10 h-10 text-slate-700" />
                  </div>
                  <div>
                    <p className="text-white font-bold mb-2">Ready for Analysis</p>
                    <p className="text-slate-500 text-sm max-w-[200px]">Click the summarize button to extract key insights and study points.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadNotes;
