import React, { useState } from 'react';
import {
  UploadCloud,
  AlertCircle,
  CheckCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

const TARGET_ROLES = [
  'Software Development Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Engineer',
  'DevOps / Cloud Engineer',
  'Other',
];

export const ResumeUploader = ({ onUpload, isAnalyzing }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('Software Development Engineer');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const validateAndSetFile = (selectedFile) => {
    setError('');
    if (!selectedFile) return;

    if (
      !selectedFile.name.toLowerCase().endsWith('.pdf') &&
      selectedFile.type !== 'application/pdf'
    ) {
      setError('Please select a valid PDF document (.pdf).');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Resume file size exceeds the 5MB limit. Please upload a smaller PDF.');
      return;
    }

    setFile(selectedFile);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file) {
      setError('Please choose a PDF resume to analyze.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('targetRole', targetRole);

    onUpload(formData);
  };

  const panelClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200';

  const headingClass = isDark ? 'text-white' : 'text-slate-900';
  const descriptionClass = isDark ? 'text-slate-300' : 'text-slate-600';

  const inputClass = isDark
    ? 'bg-slate-900 border-slate-700 text-slate-100'
    : 'bg-white border-slate-300 text-slate-900';

  return (
    <div className={`border rounded-2xl p-6 shadow-xl ${panelClass}`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-500">
          <Sparkles className="w-6 h-6" />
        </div>

        <div>
          <h3 className={`text-xl font-bold tracking-tight ${headingClass}`}>
            AI Resume Analyzer
          </h3>
          <p className={`text-xs ${descriptionClass}`}>
            Powered by Google Gemini — In-depth role alignment, ATS audit & bullet improvements
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label
            className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${descriptionClass}`}
          >
            Target Engineering Role *
          </label>

          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            disabled={isAnalyzing}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputClass}`}
          >
            {TARGET_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
            dragActive
              ? 'border-indigo-500 bg-indigo-500/5'
              : file
                ? 'border-emerald-500/50 bg-emerald-500/5'
                : isDark
                  ? 'border-slate-700 bg-slate-900/40 hover:border-slate-600'
                  : 'border-slate-300 bg-slate-50 hover:border-indigo-300'
          }`}
        >
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) =>
              e.target.files && validateAndSetFile(e.target.files[0])
            }
            disabled={isAnalyzing}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />

          <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
            {file ? (
              <>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                  <CheckCircle className="w-6 h-6" />
                </div>

                <div>
                  <p className={`font-semibold text-sm ${headingClass}`}>
                    {file.name}
                  </p>
                  <p className={`text-xs ${descriptionClass}`}>
                    {(file.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-500">
                  <UploadCloud className="w-6 h-6" />
                </div>

                <div>
                  <p className={`font-semibold text-sm ${headingClass}`}>
                    Drop your PDF resume here, or{' '}
                    <span className="text-indigo-500 underline">browse</span>
                  </p>
                  <p className={`text-xs mt-1 ${descriptionClass}`}>
                    PDF documents only (Up to 5 MB)
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        <div
          className={`flex items-start space-x-2 text-[11px] p-3 rounded-xl border ${
            isDark
              ? 'text-slate-300 bg-slate-900/60 border-slate-800'
              : 'text-slate-600 bg-slate-50 border-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
          <span>
            Resumes are extracted in-memory and not permanently saved on server disks. Code Minder provides algorithmic guidance and does not guarantee interview selection.
          </span>
        </div>

        <button
          type="submit"
          disabled={!file || isAnalyzing}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-glow-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <span>Analyzing Resume with Gemini...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Analyze Resume for {targetRole}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};