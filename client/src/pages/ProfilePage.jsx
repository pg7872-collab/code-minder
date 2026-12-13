import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Briefcase,
  Flame,
  CheckCircle,
  RefreshCw,
  Bookmark,
  Link2,
} from 'lucide-react';

import { profileApi } from '../api/profileApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { StatCard } from '../components/common/StatCard.jsx';
import { DifficultyBadge, PlatformBadge } from '../components/common/Badge.jsx';
import { SkeletonLoader } from '../components/common/Skeleton.jsx';
import { Toast } from '../components/common/Toast.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export const ProfilePage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { user, refreshUser } = useAuth();

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lcUsername, setLcUsername] = useState('');
  const [cfUsername, setCfUsername] = useState('');
  const [syncingPlatform, setSyncingPlatform] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const panelClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';

  const innerClass = isDark
    ? 'bg-slate-900/60 border-slate-800'
    : 'bg-slate-50 border-slate-200';

  const headingClass = isDark ? 'text-white' : 'text-slate-900';
  const bodyClass = isDark ? 'text-slate-200' : 'text-slate-700';
  const mutedClass = isDark ? 'text-slate-400' : 'text-slate-600';

  const inputClass = isDark
    ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-500';

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await profileApi.getProfile();

      if (res.success && res.data) {
        setProfileData(res.data);

        if (res.data.user?.externalProfiles?.leetcode?.username) {
          setLcUsername(res.data.user.externalProfiles.leetcode.username);
        }

        if (res.data.user?.externalProfiles?.codeforces?.username) {
          setCfUsername(res.data.user.externalProfiles.codeforces.username);
        }
      }
    } catch (err) {
      setToast({
        message: err.message || 'Failed to load profile.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSync = async (platform, username) => {
    if (!username.trim()) {
      setToast({
        message: `Please enter a ${platform} username.`,
        type: 'error',
      });
      return;
    }

    setSyncingPlatform(platform);

    try {
      const res = await profileApi.syncExternal(platform, username);

      if (res.success) {
        setToast({
          message: `${platform} profile synchronized successfully!`,
          type: 'success',
        });

        await fetchProfile();
        await refreshUser();
      }
    } catch (err) {
      setToast({
        message: err.message || `Failed to sync ${platform} profile.`,
        type: 'error',
      });
    } finally {
      setSyncingPlatform('');
    }
  };

  if (loading) return <SkeletonLoader />;

  const u = profileData?.user || user;
  const stats = profileData?.stats || u?.stats || {};
  const questionsSummary = profileData?.questionsSummary || {};
  const lc = u?.externalProfiles?.leetcode;
  const cf = u?.externalProfiles?.codeforces;
  const bookmarkedContests = profileData?.bookmarkedContests || [];
  const revisionQuestions = profileData?.revisionQuestions || [];

  return (
    <div className="space-y-8 pb-12">
      {toast.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ message: '', type: 'success' })}
        />
      )}

      {/* Profile Overview */}
      <div className={`border rounded-2xl p-6 sm:p-8 shadow-xl ${panelClass}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-5 min-w-0">
            <img
              src={
                u?.avatar ||
                `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(u?.name || 'User')}`
              }
              alt={u?.name || 'User'}
              className="w-20 h-20 rounded-2xl border-2 border-indigo-500/40 bg-slate-800 object-cover shadow-glow-primary"
            />

            <div className="space-y-1 min-w-0">
              <h1 className={`text-2xl font-black tracking-tight ${headingClass}`}>
                {u?.name}
              </h1>

              <p className={`text-xs font-mono ${mutedClass}`}>
                {u?.email}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-500 border border-indigo-500/30">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{u?.targetRole}</span>
                </span>

                {u?.college && (
                  <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
                    isDark
                      ? 'bg-slate-800 text-slate-300 border-slate-700'
                      : 'bg-slate-100 text-slate-700 border-slate-300'
                  }`}>
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>
                      {u.college}{' '}
                      {u.graduationYear
                        ? `('${String(u.graduationYear).slice(-2)})`
                        : ''}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Streak */}
          <div className={`flex items-center space-x-4 p-4 rounded-xl border ${innerClass}`}>
            <div className={`text-center px-3 border-r ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <p className={`text-[10px] uppercase font-bold tracking-wider ${mutedClass}`}>
                Current Streak
              </p>
              <p className="text-xl font-black font-mono text-amber-500 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span>{stats.currentStreak || 0}d</span>
              </p>
            </div>

            <div className="text-center px-3">
              <p className={`text-[10px] uppercase font-bold tracking-wider ${mutedClass}`}>
                Longest Streak
              </p>
              <p className="text-xl font-black font-mono text-cyan-500">
                {stats.longestStreak || 0}d
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Solved Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Solved"
          value={questionsSummary.totalSolved || 0}
          subtitle={`Across ${questionsSummary.totalTracked || 0} total questions`}
          icon={CheckCircle}
          accentColor="indigo"
        />
        <StatCard
          title="Easy Solved"
          value={questionsSummary.easy || 0}
          subtitle="Foundational problems"
          icon={CheckCircle}
          accentColor="emerald"
        />
        <StatCard
          title="Medium Solved"
          value={questionsSummary.medium || 0}
          subtitle="Core interview standards"
          icon={CheckCircle}
          accentColor="amber"
        />
        <StatCard
          title="Hard Solved"
          value={questionsSummary.hard || 0}
          subtitle="Advanced algorithms & DP"
          icon={CheckCircle}
          accentColor="rose"
        />
      </div>

      {/* External Profile Sync */}
      <div className={`border rounded-2xl p-6 shadow-xl space-y-6 ${panelClass}`}>
        <div>
          <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${headingClass}`}>
            <Link2 className="w-4 h-4 text-indigo-500" />
            Connect External Coding Profiles
          </h3>

          <p className={`text-xs mt-1 ${mutedClass}`}>
            Link official LeetCode and Codeforces accounts to aggregate statistics on your Code Minder developer profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LeetCode */}
          <div className={`p-5 rounded-xl border space-y-4 ${innerClass}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sm text-amber-500">
                LeetCode Official Sync
              </span>

              {lc?.lastFetched && (
                <span className={`text-[10px] ${mutedClass}`}>
                  Synced: {new Date(lc.lastFetched).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="LeetCode username"
                value={lcUsername}
                onChange={(e) => setLcUsername(e.target.value)}
                className={`min-w-0 flex-1 px-3.5 py-2 rounded-xl border text-xs focus:outline-none focus:border-indigo-500 ${inputClass}`}
              />

              <button
                type="button"
                onClick={() => handleSync('leetcode', lcUsername)}
                disabled={syncingPlatform === 'leetcode'}
                className="px-4 py-2 rounded-xl bg-amber-500/20 text-amber-600 border border-amber-500/30 hover:bg-amber-500/30 text-xs font-semibold transition-colors flex items-center gap-1.5 disabled:opacity-50"
              >
                {syncingPlatform === 'leetcode' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : 'Sync'}
              </button>
            </div>

            {lc?.username && (
              <div className={`grid grid-cols-3 gap-2 pt-2 border-t text-center font-mono ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className={`text-[10px] ${mutedClass}`}>Solved</p>
                  <p className={`text-sm font-bold ${headingClass}`}>{lc.solved}</p>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className={`text-[10px] ${mutedClass}`}>Ranking</p>
                  <p className="text-sm font-bold text-amber-500">
                    {lc.ranking?.toLocaleString() || '—'}
                  </p>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className={`text-[10px] ${mutedClass}`}>Med / Hard</p>
                  <p className="text-sm font-bold text-indigo-500">
                    {lc.medium}/{lc.hard}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Codeforces */}
          <div className={`p-5 rounded-xl border space-y-4 ${innerClass}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sm text-blue-500">
                Codeforces Official Sync
              </span>

              {cf?.lastFetched && (
                <span className={`text-[10px] ${mutedClass}`}>
                  Synced: {new Date(cf.lastFetched).toLocaleDateString()}
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Codeforces handle"
                value={cfUsername}
                onChange={(e) => setCfUsername(e.target.value)}
                className={`min-w-0 flex-1 px-3.5 py-2 rounded-xl border text-xs focus:outline-none focus:border-indigo-500 ${inputClass}`}
              />

              <button
                type="button"
                onClick={() => handleSync('codeforces', cfUsername)}
                disabled={syncingPlatform === 'codeforces'}
                className="px-4 py-2 rounded-xl bg-blue-500/20 text-blue-600 border border-blue-500/30 hover:bg-blue-500/30 text-xs font-semibold transition-colors flex items-center gap-1.5 disabled:opacity-50"
              >
                {syncingPlatform === 'codeforces' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : 'Sync'}
              </button>
            </div>

            {cf?.username && (
              <div className={`grid grid-cols-3 gap-2 pt-2 border-t text-center font-mono ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className={`text-[10px] ${mutedClass}`}>Rating</p>
                  <p className="text-sm font-bold text-blue-500">{cf.rating || 0}</p>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className={`text-[10px] ${mutedClass}`}>Rank</p>
                  <p className="text-sm font-bold text-purple-500">{cf.rank || 'Unrated'}</p>
                </div>
                <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className={`text-[10px] ${mutedClass}`}>Solved</p>
                  <p className={`text-sm font-bold ${headingClass}`}>{cf.solved || 0}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bookmarked Contests and Revision Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`border rounded-2xl p-5 shadow-xl space-y-3 ${panelClass}`}>
          <div className={`flex items-center justify-between pb-3 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${bodyClass}`}>
              <Bookmark className="w-4 h-4 text-indigo-500" />
              Bookmarked Contests
            </h4>
            <span className={`text-xs ${mutedClass}`}>
              {bookmarkedContests.length} Saved
            </span>
          </div>

          {bookmarkedContests.length === 0 ? (
            <p className={`text-xs py-6 text-center ${mutedClass}`}>
              No bookmarked contests yet. Star upcoming contests from the Contests tab.
            </p>
          ) : (
            <div className={`divide-y ${isDark ? 'divide-slate-800/80' : 'divide-slate-200'}`}>
              {bookmarkedContests.map((b) => (
                <div key={b._id} className="py-2.5 flex items-center justify-between text-xs gap-2">
                  <div>
                    <span className={`font-semibold ${bodyClass}`}>{b.title}</span>
                    <p className={`text-[11px] ${mutedClass}`}>
                      {new Date(b.startTime).toLocaleString()}
                    </p>
                  </div>
                  <PlatformBadge platform={b.platform} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={`border rounded-2xl p-5 shadow-xl space-y-3 ${panelClass}`}>
          <div className={`flex items-center justify-between pb-3 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${bodyClass}`}>
              <Bookmark className="w-4 h-4 text-amber-500 fill-amber-500" />
              Revision Queue
            </h4>
            <span className={`text-xs ${mutedClass}`}>
              {revisionQuestions.length} To Review
            </span>
          </div>

          {revisionQuestions.length === 0 ? (
            <p className={`text-xs py-6 text-center ${mutedClass}`}>
              Your revision queue is clear! Star questions on the DSA Tracker to mark them.
            </p>
          ) : (
            <div className={`divide-y ${isDark ? 'divide-slate-800/80' : 'divide-slate-200'}`}>
              {revisionQuestions.map((rq) => (
                <div key={rq._id} className="py-2.5 flex items-center justify-between text-xs gap-2">
                  <div>
                    <span className={`font-semibold ${bodyClass}`}>{rq.title}</span>
                    <p className="text-[11px] text-amber-500">
                      {rq.revisionNotes || rq.topic}
                    </p>
                  </div>
                  <DifficultyBadge difficulty={rq.difficulty} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};