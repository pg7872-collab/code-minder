import React, { useState } from 'react';
import {
  CheckCircle,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

export const ResumeAnalysisView = ({
  analysis,
  onDelete,
  onStartInterviewWithTopics,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState('overview');

  if (!analysis) return null;

  const score = analysis.overallScore || 75;

  const scoreColor =
    score >= 80
      ? 'text-emerald-500'
      : score >= 65
        ? 'text-amber-500'
        : 'text-rose-500';

  const panelClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200';

  const headingClass = isDark ? 'text-white' : 'text-slate-900';
  const bodyClass = isDark ? 'text-slate-200' : 'text-slate-700';
  const mutedClass = isDark ? 'text-slate-300' : 'text-slate-600';

  const innerClass = isDark
    ? 'bg-slate-900/60 border-slate-800'
    : 'bg-slate-50 border-slate-200';

  const tabs = [
    { id: 'overview', label: 'Overview & Skills' },
    { id: 'strengths', label: 'Strengths & Gaps' },
    { id: 'bullets', label: 'Bullet Point Rewrites' },
    { id: 'ats', label: 'ATS & Keywords' },
    { id: 'study', label: 'Study Topics' },
  ];

  return (
    <div className={`border rounded-2xl p-6 shadow-xl space-y-6 ${panelClass}`}>
      {/* Top Banner */}
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between pb-6 border-b gap-4 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
              {analysis.targetRole}
            </span>

            <span className={`text-xs ${mutedClass}`}>
              • Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}
            </span>
          </div>

          <h3 className={`text-xl font-bold mt-1 ${headingClass}`}>
            Analysis Report:{' '}
            <span className={`font-normal ${mutedClass}`}>
              {analysis.originalFileName}
            </span>
          </h3>
        </div>

        <div className="flex items-center space-x-4">
          <div
            className={`text-center px-4 py-2 rounded-xl border ${
              isDark
                ? 'bg-slate-900 border-slate-700'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <p className={`text-[10px] uppercase font-bold tracking-wider ${mutedClass}`}>
              Readiness Score
            </p>

            <p className={`text-2xl font-black font-mono ${scoreColor}`}>
              {score}
              <span className={`text-xs ${mutedClass}`}>/100</span>
            </p>
          </div>

          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(analysis._id)}
              className={`p-2 rounded-xl transition-colors border border-transparent ${
                isDark
                  ? 'text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20'
                  : 'text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200'
              }`}
              title="Delete report"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div
        className={`flex border-b overflow-x-auto space-x-2 text-sm ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 font-semibold transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-indigo-500 text-indigo-500'
                : isDark
                  ? 'border-transparent text-slate-300 hover:text-white'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview & Skills */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className={`p-4 rounded-xl border ${innerClass}`}>
            <h4 className={`text-xs uppercase font-bold tracking-wider mb-2 ${mutedClass}`}>
              Executive Evaluation
            </h4>

            <p className={`${bodyClass} text-sm leading-relaxed`}>
              {analysis.overallAssessment}
            </p>
          </div>

          <div>
            <h4 className={`text-xs uppercase font-bold tracking-wider mb-3 ${mutedClass}`}>
              Identified Technical Stack
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysis.technicalSkills?.map((cat, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    isDark
                      ? 'bg-slate-900/40 border-slate-800'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <h5 className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-2">
                    {cat.category}
                  </h5>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills?.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                          isDark
                            ? 'bg-slate-800 text-slate-200 border-slate-700'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Strengths & Gaps */}
      {activeTab === 'strengths' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-3">
            <h4 className="text-sm font-bold text-emerald-500 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Key Strengths Found
            </h4>

            <ul className={`space-y-2 text-xs ${bodyClass}`}>
              {analysis.strengths?.map((str, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-3">
            <h4 className="text-sm font-bold text-rose-500 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Missing / Underrepresented for {analysis.targetRole}
            </h4>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {analysis.missingSkills?.map((ms, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-rose-500/10 text-rose-500 border border-rose-500/30"
                >
                  {ms}
                </span>
              ))}
            </div>

            {analysis.weaknesses && (
              <div className={`pt-3 border-t border-rose-500/20 space-y-1.5 text-xs ${bodyClass}`}>
                <p className="font-semibold text-rose-500">
                  Improvement Areas:
                </p>

                {analysis.weaknesses.map((w, wi) => (
                  <p key={wi}>• {w}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bullet Point Suggestions */}
      {activeTab === 'bullets' && (
        <div className="space-y-4">
          <p className={`text-xs ${mutedClass}`}>
            Transform passive duty descriptions into high-impact, quantifiable accomplishment statements.
          </p>

          {analysis.bulletPointSuggestions?.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border space-y-3 ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <p className="text-[11px] uppercase font-bold text-rose-500 tracking-wider">
                  Before
                </p>
                <p className={`text-xs line-through mt-0.5 ${mutedClass}`}>
                  {item.original}
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase font-bold text-emerald-500 tracking-wider">
                  Recommended High-Impact Rewrite
                </p>
                <p className="text-xs text-emerald-600 font-medium mt-0.5">
                  {item.improved}
                </p>
              </div>

              {item.reasoning && (
                <p
                  className={`text-[11px] italic p-2.5 rounded-lg border ${
                    isDark
                      ? 'text-slate-300 bg-slate-950/60 border-slate-800'
                      : 'text-slate-600 bg-white border-slate-200'
                  }`}
                >
                  💡 {item.reasoning}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ATS Feedback */}
      {activeTab === 'ats' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className={`p-4 rounded-xl border ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200'
              }`}
            >
              <h5 className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-2">
                Keywords Matched
              </h5>

              <div className="flex flex-wrap gap-1.5">
                {analysis.atsFeedback?.keywordsFound?.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-xs bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`p-4 rounded-xl border ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-white border-slate-200'
              }`}
            >
              <h5 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-2">
                Recommended Keywords to Add
              </h5>

              <div className="flex flex-wrap gap-1.5">
                {analysis.atsFeedback?.keywordsMissing?.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-xs bg-amber-500/10 text-amber-600 border border-amber-500/20"
                  >
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {analysis.atsFeedback?.formatNotes && (
            <div className={`p-4 rounded-xl border space-y-2 ${innerClass}`}>
              <h5 className={`text-xs font-bold uppercase tracking-wider ${bodyClass}`}>
                Formatting Notes
              </h5>

              <ul className={`text-xs space-y-1 list-disc pl-4 ${mutedClass}`}>
                {analysis.atsFeedback.formatNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Recommended Study Topics */}
      {activeTab === 'study' && (
        <div className="space-y-4">
          <p className={`text-xs ${mutedClass}`}>
            Core knowledge gaps and topics you should revise before technical interviews for {analysis.targetRole}:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analysis.recommendedTopics?.map((topic, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-xl border flex items-center justify-between group transition-colors ${
                  isDark
                    ? 'bg-slate-900 border-slate-800 hover:border-indigo-500/40'
                    : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  <span className={`text-xs font-semibold ${bodyClass}`}>
                    {topic}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {onStartInterviewWithTopics && (
            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  onStartInterviewWithTopics(analysis.recommendedTopics)
                }
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shadow-glow-primary"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch Mock Interview on These Topics</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};