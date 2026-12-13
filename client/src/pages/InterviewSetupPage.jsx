import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  History,
  ArrowRight,
  Trophy,
  CheckCircle,
} from 'lucide-react';

import { interviewApi } from '../api/interviewApi.js';
import { InterviewSetupModal } from '../components/interview/InterviewSetupModal.jsx';
import { StatCard } from '../components/common/StatCard.jsx';
import { Toast } from '../components/common/Toast.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export const InterviewSetupPage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState({
    message: '',
    type: 'success',
  });

  const navigate = useNavigate();
  const location = useLocation();
  const initialTopics = location.state?.topics || [];

  const headingClass = isDark ? 'text-white' : 'text-slate-900';
  const descriptionClass = isDark ? 'text-slate-300' : 'text-slate-600';
  const cardClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';

  const cardHeadingClass = isDark ? 'text-white' : 'text-slate-900';
  const cardBodyClass = isDark ? 'text-slate-300' : 'text-slate-600';

  const innerBadgeClass = isDark
    ? 'bg-slate-800 text-slate-200'
    : 'bg-slate-100 text-slate-700';

  const dividerClass = isDark ? 'border-slate-700' : 'border-slate-200';

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await interviewApi.getHistory();

      if (res.success) {
        setHistory(res.data || []);
      }
    } catch (err) {
      console.warn('Could not load interview history:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();

    if (initialTopics.length > 0) {
      setIsModalOpen(true);
    }
  }, []);

  const handleStartSession = async (config) => {
    try {
      const res = await interviewApi.startInterview(config);

      if (res.success && res.data) {
        navigate(`/interviews/room/${res.data._id}`);
      }
    } catch (err) {
      setToast({
        message: err.message || 'Failed to start interview.',
        type: 'error',
      });
    }
  };

  const completedSessions = history.filter(
    (h) => h.status === 'completed'
  );

  const avgScore = completedSessions.length > 0
    ? Math.round(
        completedSessions.reduce(
          (acc, curr) => acc + (curr.overallReport?.averageScore || 0),
          0
        ) / completedSessions.length
      )
    : 0;

  const tracks = [
    {
      name: 'DSA & Algorithms',
      track: 'DSA',
      desc: 'Two pointers, Trees, Dynamic Programming, Graphs',
    },
    {
      name: 'Full-Stack JavaScript',
      track: 'JavaScript',
      desc: 'Event Loop, Closures, Promises, Async patterns',
    },
    {
      name: 'React Architecture',
      track: 'React',
      desc: 'Fiber reconciliation, Hooks, State management',
    },
    {
      name: 'Node.js & Backend',
      track: 'Backend',
      desc: 'Streams, Clusters, DB indexing, REST design',
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {toast.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ message: '', type: 'success' })}
        />
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2 ${headingClass}`}>
            <span>AI Technical Interview Simulator</span>
            <Bot className="w-6 h-6 text-indigo-500" />
          </h1>

          <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${descriptionClass}`}>
            Simulate realistic technical and behavioral interviews
            with Google Gemini, evaluated on industrial grading rubrics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-glow-primary transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Configure New Mock Interview</span>
        </button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Interviews Completed"
          value={completedSessions.length}
          subtitle={`Across ${history.length} total sessions`}
          icon={CheckCircle}
          accentColor="indigo"
        />

        <StatCard
          title="Average Rubric Score"
          value={avgScore > 0 ? `${avgScore} / 100` : '—'}
          subtitle={
            avgScore >= 75
              ? 'Ready for onsite technical rounds'
              : 'Continue regular practice'
          }
          icon={Trophy}
          accentColor="purple"
        />

        <StatCard
          title="Available Tracks"
          value="8 Specialized"
          subtitle="DSA, React, Node, System Design, HR"
          icon={Bot}
          accentColor="cyan"
        />
      </div>

      {/* Quick Launch Tracks */}
      <div className="space-y-3">
        <h3 className={`text-sm font-bold uppercase tracking-wider ${headingClass}`}>
          Quick Launch Tracks
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tracks.map((item) => (
            <button
              type="button"
              key={item.track}
              onClick={() => setIsModalOpen(true)}
              className={`text-left p-5 rounded-2xl border hover:border-indigo-400 transition-all cursor-pointer group shadow-lg flex flex-col justify-between ${cardClass}`}
            >
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${innerBadgeClass}`}>
                  {item.track}
                </span>

                <h4 className={`text-base font-bold mt-2 group-hover:text-indigo-500 transition-colors ${cardHeadingClass}`}>
                  {item.name}
                </h4>

                <p className={`text-xs mt-1 line-clamp-2 ${cardBodyClass}`}>
                  {item.desc}
                </p>
              </div>

              <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs font-semibold text-indigo-500 group-hover:translate-x-1 transition-transform ${dividerClass}`}>
                <span>Start Simulation</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Past Sessions History */}
      <div className={`border rounded-2xl p-6 shadow-xl space-y-4 ${cardClass}`}>
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${dividerClass}`}>
          <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${cardHeadingClass}`}>
            <History className="w-4 h-4 text-indigo-500" />
            Interview History & Detailed Reports
          </h3>

          <span className={`text-xs ${cardBodyClass}`}>
            {history.length} Sessions
          </span>
        </div>

        {loading ? (
          <div className={`py-6 text-center text-xs ${cardBodyClass}`}>
            Loading interview records...
          </div>
        ) : history.length === 0 ? (
          <p className={`text-xs py-8 text-center ${cardBodyClass}`}>
            No interview sessions taken yet. Click
            {' '} "Configure New Mock Interview" to launch your
            first session!
          </p>
        ) : (
          <div className={`divide-y ${isDark ? 'divide-slate-700/80' : 'divide-slate-200'}`}>
            {history.map((h) => {
              const score = h.overallReport?.averageScore || 0;
              const date = new Date(h.createdAt).toLocaleDateString();

              return (
                <div
                  key={h._id}
                  className={`py-3 flex flex-wrap items-center justify-between gap-3 px-2 rounded-xl transition-colors group ${isDark ? 'hover:bg-slate-800/30' : 'hover:bg-slate-100'}`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`font-semibold text-sm group-hover:text-indigo-500 transition-colors ${cardHeadingClass}`}>
                        {h.role}
                      </span>

                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${innerBadgeClass}`}>
                        {h.interviewType}
                      </span>

                      <span className={`text-xs px-2 py-0.5 rounded ${isDark ? 'bg-slate-800/60 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                        {h.difficulty}
                      </span>
                    </div>

                    <p className={`text-[11px] ${cardBodyClass}`}>
                      Date: {date} • Status:{' '}
                      <span className="uppercase font-semibold">
                        {h.status}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    {h.status === 'completed' && (
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-indigo-500">
                          {score}/100
                        </span>

                        <p className={`text-[10px] ${cardBodyClass}`}>
                          {h.overallReport?.performanceRating}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => navigate(`/interviews/room/${h._id}`)}
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-500 hover:bg-indigo-600 hover:text-white border border-indigo-500/30 text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <span>
                        {h.status === 'completed'
                          ? 'View Report'
                          : 'Resume Session'}
                      </span>

                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Setup Modal */}
      <InterviewSetupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onStart={handleStartSession}
        initialTopics={initialTopics}
      />
    </div>
  );
};