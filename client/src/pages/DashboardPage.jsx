import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import {
  Code2,
  Flame,
  CheckCircle,
  Plus,
  Trophy,
  Bot,
  ArrowRight,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext.jsx';

import { dashboardApi } from '../api/dashboardApi.js';
import { questionApi } from '../api/questionApi.js';

import { StatCard } from '../components/common/StatCard.jsx';
import {
  DifficultyBadge,
  PlatformBadge,
} from '../components/common/Badge.jsx';

import { SkeletonLoader } from '../components/common/Skeleton.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { QuestionModal } from '../components/questions/QuestionModal.jsx';
import { CountdownTimer } from '../components/contests/CountdownTimer.jsx';
import { Toast } from '../components/common/Toast.jsx';

export const DashboardPage = () => {
  const { theme } = useTheme();
  const { user, refreshUser } = useAuth();

  const isDark = theme === 'dark';

  // Theme styles
  const cardClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';

  const headingClass = isDark
    ? 'text-white'
    : 'text-slate-900';

  const textClass = isDark
    ? 'text-slate-300'
    : 'text-slate-700';

  const mutedClass = isDark
    ? 'text-slate-400'
    : 'text-slate-600';

  const borderClass = isDark
    ? 'border-slate-800'
    : 'border-slate-200';

  const hoverClass = isDark
    ? 'hover:bg-slate-800/40'
    : 'hover:bg-slate-50';

  const chartTextColor = isDark ? '#94A3B8' : '#475569';

  const tooltipStyle = {
    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
    borderColor: isDark ? '#334155' : '#E2E8F0',
    borderRadius: '8px',
    color: isDark ? '#F8FAFC' : '#0F172A',
    fontSize: '12px',
  };

  // States
  const [dashboardData, setDashboardData] = useState(null);
  const [activityData, setActivityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chartView, setChartView] = useState('weekly');

  const [toast, setToast] = useState({
    message: '',
    type: 'success',
  });

  // Fetch Dashboard Data
  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const [statsRes, activityRes] = await Promise.all([
        dashboardApi.getStats(),
        dashboardApi.getActivity(),
      ]);

      if (statsRes.success) {
        setDashboardData(statsRes.data);
      }

      if (activityRes.success) {
        setActivityData(activityRes.data);
      }
    } catch (err) {
      console.error('Error loading dashboard:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Create Question
  const handleCreateQuestion = async (formData) => {
    await questionApi.createQuestion(formData);

    setToast({
      message: 'Problem logged successfully!',
      type: 'success',
    });

    await fetchDashboard();
    await refreshUser();
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="space-y-6">
        <div
          className={`h-10 w-48 rounded animate-pulse ${
            isDark ? 'bg-slate-800' : 'bg-slate-200'
          }`}
        />
        <SkeletonLoader />
      </div>
    );
  }

  // Dashboard Statistics
  const stats = dashboardData?.stats || {};

  const totalSolved = stats.totalSolved || 0;
  const easy = stats.easy || 0;
  const medium = stats.medium || 0;
  const hard = stats.hard || 0;

  const currentStreak = stats.currentStreak || 0;
  const longestStreak = stats.longestStreak || 0;

  const topTopics = dashboardData?.topTopics || [];
  const recentSolved = dashboardData?.recentSolved || [];
  const upcomingContests = dashboardData?.upcomingContests || [];

  const interviewSummary = dashboardData?.interviewSummary || {};

  const currentChartData =
    chartView === 'weekly'
      ? activityData?.weekly || []
      : activityData?.monthly || [];

  return (
    <div className="space-y-8 pb-10">

      {/* Toast Notification */}
      {toast.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast({
              message: '',
              type: 'success',
            })
          }
        />
      )}

      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

        <div>
          <h1
            className={`text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2 ${headingClass}`}
          >
            <span>
              Welcome back, {user?.name?.split(' ')[0] || 'Engineer'}
            </span>

            <span className="text-xl">👋</span>
          </h1>

          <p className={`text-xs sm:text-sm mt-1 ${mutedClass}`}>
            Preparing for{' '}
            <span
              className={`font-semibold ${
                isDark ? 'text-indigo-400' : 'text-indigo-600'
              }`}
            >
              {user?.targetRole}
            </span>{' '}
            • Keep solving daily to build momentum.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Log Question</span>
          </button>

          <Link
            to="/interviews"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg transition-all flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4" />
            <span>AI Mock Interview</span>
          </Link>

          <Link
            to="/contests"
            className={`px-3.5 py-2.5 rounded-xl border font-semibold text-xs transition-colors flex items-center gap-1.5 ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Contests</span>
          </Link>

        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Total Solved"
          value={totalSolved}
          subtitle={`Across ${stats.totalQuestionsTracked || totalSolved} tracked`}
          icon={CheckCircle}
          accentColor="indigo"
          trend={`${stats.inProgressCount || 0} In Progress`}
        />

        <StatCard
          title="Coding Streak"
          value={`${currentStreak} Days`}
          subtitle={`Best: ${longestStreak} days continuous`}
          icon={Flame}
          accentColor="amber"
          trend={
            currentStreak > 0
              ? 'Active Today'
              : 'Solve a problem today!'
          }
        />

        <StatCard
          title="Difficulty Split"
          value={`${easy}E • ${medium}M • ${hard}H`}
          subtitle="Easy / Medium / Hard"
          icon={TrendingUp}
          accentColor="cyan"
        />

        <StatCard
          title="AI Mock Score"
          value={
            interviewSummary.averageScore > 0
              ? `${interviewSummary.averageScore}/100`
              : 'Unrated'
          }
          subtitle={`${interviewSummary.completedSessions || 0} Simulations Completed`}
          icon={Bot}
          accentColor="purple"
        />

      </div>

      {/* Charts and Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Problem Solving Chart */}
        <div
          className={`lg:col-span-2 border rounded-2xl p-5 shadow-xl space-y-4 ${cardClass}`}
        >

          <div
            className={`flex items-center justify-between pb-3 border-b ${borderClass}`}
          >
            <div className="flex items-center space-x-2">

              <TrendingUp className="w-4 h-4 text-indigo-400" />

              <h3
                className={`text-sm font-bold uppercase tracking-wider ${headingClass}`}
              >
                Problem Solving Consistency
              </h3>

            </div>

            {/* Chart Toggle */}
            <div
              className={`flex items-center gap-1 p-1 rounded-xl text-xs border ${
                isDark
                  ? 'bg-slate-900 border-slate-800'
                  : 'bg-slate-100 border-slate-300'
              }`}
            >

              <button
                onClick={() => setChartView('weekly')}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  chartView === 'weekly'
                    ? 'bg-indigo-600 text-white'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                7 Days
              </button>

              <button
                onClick={() => setChartView('monthly')}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  chartView === 'monthly'
                    ? 'bg-indigo-600 text-white'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                30 Days
              </button>

            </div>
          </div>

          {/* Chart */}
          <div className="h-64 w-full pt-2">

            <ResponsiveContainer width="100%" height="100%">

              {chartView === 'weekly' ? (

                <BarChart
                  data={currentChartData}
                  margin={{
                    top: 10,
                    right: 10,
                    left: -20,
                    bottom: 0,
                  }}
                >
                  <XAxis
                    dataKey="day"
                    stroke={chartTextColor}
                    fontSize={12}
                    tickLine={false}
                  />

                  <YAxis
                    stroke={chartTextColor}
                    fontSize={12}
                    allowDecimals={false}
                    tickLine={false}
                  />

                  <Tooltip contentStyle={tooltipStyle} />

                  <Bar
                    dataKey="count"
                    fill="#6366F1"
                    radius={[6, 6, 0, 0]}
                    name="Solved Problems"
                  />

                </BarChart>

              ) : (

                <AreaChart
                  data={currentChartData}
                  margin={{
                    top: 10,
                    right: 10,
                    left: -20,
                    bottom: 0,
                  }}
                >

                  <defs>
                    <linearGradient
                      id="colorCount"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#6366F1"
                        stopOpacity={0.6}
                      />

                      <stop
                        offset="95%"
                        stopColor="#6366F1"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <XAxis
                    dataKey="label"
                    stroke={chartTextColor}
                    fontSize={11}
                    tickLine={false}
                  />

                  <YAxis
                    stroke={chartTextColor}
                    fontSize={11}
                    allowDecimals={false}
                    tickLine={false}
                  />

                  <Tooltip contentStyle={tooltipStyle} />

                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#6366F1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorCount)"
                    name="Solved Problems"
                  />

                </AreaChart>

              )}

            </ResponsiveContainer>

          </div>
        </div>

        {/* Top Solved Topics */}
        <div
          className={`border rounded-2xl p-5 shadow-xl flex flex-col justify-between ${cardClass}`}
        >

          <div>

            <div
              className={`flex items-center justify-between pb-3 border-b mb-4 ${borderClass}`}
            >

              <h3
                className={`text-sm font-bold uppercase tracking-wider ${headingClass}`}
              >
                Top Solved Topics
              </h3>

              <Link
                to="/questions"
                className="text-xs font-semibold text-indigo-500 hover:underline"
              >
                View All
              </Link>

            </div>

            {topTopics.length === 0 ? (

              <p className={`text-xs py-8 text-center ${mutedClass}`}>
                No questions solved yet. Start logging problems to see topic distribution!
              </p>

            ) : (

              <div className="space-y-3.5">

                {topTopics.map((item, idx) => {

                  const percent = Math.min(
                    100,
                    Math.round(
                      (item.count / Math.max(1, totalSolved)) * 100
                    )
                  );

                  return (

                    <div key={idx} className="space-y-1.5">

                      <div className="flex justify-between text-xs font-medium">

                        <span className={textClass}>
                          {item.topic}
                        </span>

                        <span className={`font-mono ${mutedClass}`}>
                          {item.count} solved ({percent}%)
                        </span>

                      </div>

                      <div
                        className={`w-full h-2 rounded-full overflow-hidden ${
                          isDark ? 'bg-slate-800' : 'bg-slate-200'
                        }`}
                      >
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                    </div>

                  );

                })}

              </div>

            )}

          </div>

          <div
            className={`pt-4 mt-4 border-t text-xs flex items-center justify-between ${borderClass} ${mutedClass}`}
          >
            <span>Pattern coverage</span>

            <span className="text-indigo-500 font-mono font-semibold">
              {topTopics.length}/20 Categories Active
            </span>
          </div>

        </div>

      </div>

      {/* Recent Questions and Contests */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent Solved Problems */}
        <div
          className={`lg:col-span-2 border rounded-2xl p-5 shadow-xl space-y-4 ${cardClass}`}
        >

          <div
            className={`flex items-center justify-between pb-3 border-b ${borderClass}`}
          >

            <h3
              className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${headingClass}`}
            >
              <Code2 className="w-4 h-4 text-indigo-400" />
              Recent Solved Problems
            </h3>

            <Link
              to="/questions"
              className="text-xs font-semibold text-indigo-500 hover:underline"
            >
              Open DSA Tracker →
            </Link>

          </div>

          {recentSolved.length === 0 ? (

            <EmptyState
              title="No problems logged yet"
              description="Keep track of every DSA question you solve, along with key insights and revision notes."
              actionText="Log Your First Problem"
              onAction={() => setIsModalOpen(true)}
            />

          ) : (

            <div
              className={`divide-y ${
                isDark ? 'divide-slate-800/80' : 'divide-slate-200'
              }`}
            >

              {recentSolved.map((q) => (

                <div
                  key={q._id}
                  className={`py-3 flex items-center justify-between px-2 rounded-xl transition-colors group ${hoverClass}`}
                >

                  <div className="space-y-1">

                    <div className="flex items-center space-x-2">

                      <span
                        className={`font-semibold text-sm transition-colors ${
                          isDark
                            ? 'text-slate-200 group-hover:text-indigo-300'
                            : 'text-slate-800 group-hover:text-indigo-600'
                        }`}
                      >
                        {q.title}
                      </span>

                      {q.problemUrl && (

                        <a
                          href={q.problemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-indigo-500"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                      )}

                    </div>

                    <div
                      className={`flex items-center space-x-2 text-xs ${mutedClass}`}
                    >
                      <span>{q.topic}</span>
                      <span>•</span>
                      <span>
                        {new Date(q.dateSolved).toLocaleDateString()}
                      </span>
                    </div>

                  </div>

                  <div className="flex items-center space-x-2">
                    <PlatformBadge platform={q.platform} />
                    <DifficultyBadge difficulty={q.difficulty} />
                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Upcoming Contests */}
        <div
          className={`border rounded-2xl p-5 shadow-xl space-y-4 flex flex-col justify-between ${cardClass}`}
        >

          <div>

            <div
              className={`flex items-center justify-between pb-3 border-b ${borderClass}`}
            >

              <h3
                className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${headingClass}`}
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                Upcoming Contests
              </h3>

              <Link
                to="/contests"
                className="text-xs font-semibold text-indigo-500 hover:underline"
              >
                View All
              </Link>

            </div>

            {upcomingContests.length === 0 ? (

              <p className={`text-xs py-8 text-center ${mutedClass}`}>
                No contests scheduled right now.
              </p>

            ) : (

              <div
                className={`divide-y ${
                  isDark ? 'divide-slate-800/80' : 'divide-slate-200'
                }`}
              >

                {upcomingContests.slice(0, 3).map((c) => (

                  <div key={c.id} className="py-3 space-y-1.5">

                    <div className="flex items-center justify-between">
                      <PlatformBadge platform={c.platform} />

                      <CountdownTimer
                        targetDate={c.startTime}
                        endDate={c.endTime}
                      />
                    </div>

                    <h5
                      className={`text-xs font-bold line-clamp-1 ${
                        isDark ? 'text-slate-200' : 'text-slate-800'
                      }`}
                    >
                      {c.title}
                    </h5>

                    <p className={`text-[11px] ${mutedClass}`}>
                      {new Date(c.startTime).toLocaleDateString(undefined, {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* Explore Contests Button */}
          <Link
            to="/contests"
            className={`w-full py-2.5 rounded-xl border text-center text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
              isDark
                ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
            }`}
          >
            <span>Explore All Contests & Bookmarks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

        </div>

      </div>

      {/* Add Question Modal */}
      <QuestionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateQuestion}
      />

    </div>
  );
};