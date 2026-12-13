import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  History,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

import { resumeApi } from '../api/resumeApi.js';
import { ResumeUploader } from '../components/resume/ResumeUploader.jsx';
import { ResumeAnalysisView } from '../components/resume/ResumeAnalysisView.jsx';
import { Toast } from '../components/common/Toast.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export const ResumeAnalyzerPage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [toast, setToast] = useState({
    message: '',
    type: 'success',
  });

  const navigate = useNavigate();

  const headingClass = isDark ? 'text-white' : 'text-slate-900';
  const descriptionClass = isDark ? 'text-slate-300' : 'text-slate-600';

  const panelClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';

  const bodyClass = isDark ? 'text-slate-300' : 'text-slate-600';

  const dividerClass = isDark ? 'border-slate-800' : 'border-slate-200';

  const fetchHistory = async () => {
    try {
      setLoadingHistory(true);
      const res = await resumeApi.getHistory();

      if (res.success) {
        setHistory(res.data || []);
      }
    } catch (err) {
      console.warn('Could not load history:', err.message);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleUploadResume = async (formData) => {
    setIsAnalyzing(true);

    try {
      const res = await resumeApi.analyzeResume(formData);

      if (res.success && res.data) {
        setCurrentAnalysis(res.data);

        setToast({
          message: 'Resume analysis completed with Gemini!',
          type: 'success',
        });

        await fetchHistory();
      }
    } catch (err) {
      setToast({
        message: err.message || 'Failed to analyze resume.',
        type: 'error',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectHistory = async (id) => {
    try {
      const res = await resumeApi.getById(id);

      if (res.success) {
        setCurrentAnalysis(res.data);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      setToast({
        message: err.message || 'Could not load record',
        type: 'error',
      });
    }
  };

  const handleDeleteAnalysis = async (id) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this analysis report?'
      )
    ) return;

    try {
      await resumeApi.deleteAnalysis(id);

      setToast({
        message: 'Analysis record deleted.',
        type: 'info',
      });

      if (currentAnalysis?._id === id) {
        setCurrentAnalysis(null);
      }

      await fetchHistory();
    } catch (err) {
      setToast({
        message: err.message || 'Failed to delete record',
        type: 'error',
      });
    }
  };

  const handleStartInterviewWithTopics = (topics) => {
    navigate('/interviews', { state: { topics } });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Toast */}
      {toast.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ message: '', type: 'success' })}
        />
      )}

      {/* Header */}
      <div>
        <h1 className={`text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2 ${headingClass}`}>
          <span>AI Resume Analyzer</span>
          <Sparkles className="w-6 h-6 text-purple-500" />
        </h1>

        <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${descriptionClass}`}>
          Upload your resume in PDF format to receive role-aligned
          ATS audit, keyword gaps, and Google XYZ bullet rewrites.
        </p>
      </div>

      {/* Resume Upload */}
      {!currentAnalysis && (
        <ResumeUploader
          onUpload={handleUploadResume}
          isAnalyzing={isAnalyzing}
        />
      )}

      {/* Detailed Analysis */}
      {currentAnalysis && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setCurrentAnalysis(null)}
              className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-white hover:bg-slate-800'
                  : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-100'
              }`}
            >
              ← Upload Another Resume
            </button>
          </div>

          <ResumeAnalysisView
            analysis={currentAnalysis}
            onDelete={handleDeleteAnalysis}
            onStartInterviewWithTopics={handleStartInterviewWithTopics}
          />
        </div>
      )}

      {/* Previous Analyses History */}
      <div className={`border rounded-2xl p-6 shadow-xl space-y-4 ${panelClass}`}>
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${dividerClass}`}>
          <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${headingClass}`}>
            <History className="w-4 h-4 text-indigo-500" />
            Previous Resume Analyses
          </h3>

          <span className={`text-xs ${bodyClass}`}>
            {history.length} Saved Records
          </span>
        </div>

        {loadingHistory ? (
          <div className={`py-4 text-center text-xs ${bodyClass}`}>
            Loading analysis history...
          </div>
        ) : history.length === 0 ? (
          <p className={`text-xs py-6 text-center ${bodyClass}`}>
            No previous resume scans found. Upload a resume above
            to save your first audit.
          </p>
        ) : (
          <div className={`divide-y ${isDark ? 'divide-slate-700/80' : 'divide-slate-200'}`}>
            {history.map((item) => (
              <div
                key={item._id}
                className={`py-3 flex flex-wrap items-center justify-between gap-3 px-2 rounded-xl transition-colors group ${
                  isDark ? 'hover:bg-slate-800/30' : 'hover:bg-slate-100'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`font-semibold text-sm group-hover:text-indigo-500 transition-colors break-all ${headingClass}`}>
                      {item.originalFileName}
                    </span>

                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                      isDark
                        ? 'bg-slate-800 text-slate-200'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {item.targetRole}
                    </span>
                  </div>

                  <p className={`text-[11px] ${bodyClass}`}>
                    Scanned on{' '}
                    {new Date(item.createdAt).toLocaleDateString()}
                    {' '}• ATS Readiness:{' '}
                    {item.atsFeedback?.score || item.overallScore}%
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleSelectHistory(item._id)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-500 hover:bg-indigo-600 hover:text-white border border-indigo-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
                  >
                    <span>View Report</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteAnalysis(item._id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isDark
                        ? 'text-slate-300 hover:text-rose-400 hover:bg-rose-500/10'
                        : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                    }`}
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};