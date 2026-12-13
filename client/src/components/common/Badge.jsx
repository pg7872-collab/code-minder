import React from 'react';
import { useTheme } from '../../context/ThemeContext.jsx';

export const DifficultyBadge = ({ difficulty }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const styles = {
    Easy: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30',
    Medium: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
    Hard: 'bg-rose-500/10 text-rose-500 border-rose-500/30',
  };

  const fallbackStyle = isDark
    ? 'bg-slate-800 text-slate-300 border-slate-700'
    : 'bg-slate-100 text-slate-700 border-slate-300';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        styles[difficulty] || fallbackStyle
      }`}
    >
      {difficulty}
    </span>
  );
};

export const StatusBadge = ({ status }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const styles = {
    Solved: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/30',
    'In Progress': 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30',
    'Not Started': isDark
      ? 'bg-slate-700/30 text-slate-300 border-slate-700'
      : 'bg-slate-100 text-slate-700 border-slate-300',
  };

  const fallbackStyle = isDark
    ? 'bg-slate-800 text-slate-300 border-slate-700'
    : 'bg-slate-100 text-slate-700 border-slate-300';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
        styles[status] || fallbackStyle
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
          status === 'Solved'
            ? 'bg-indigo-500'
            : status === 'In Progress'
              ? 'bg-cyan-500'
              : 'bg-slate-500'
        }`}
      />
      {status}
    </span>
  );
};

export const PlatformBadge = ({ platform }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const colors = {
    LeetCode: 'text-amber-500 bg-amber-500/10 border-amber-500/30',
    Codeforces: 'text-blue-500 bg-blue-500/10 border-blue-500/30',
    GeeksforGeeks: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
    CodeStudio: 'text-orange-500 bg-orange-500/10 border-orange-500/30',
    CodeChef: 'text-yellow-600 bg-yellow-500/10 border-yellow-500/30',
    AtCoder: 'text-purple-500 bg-purple-500/10 border-purple-500/30',
  };

  const fallbackStyle = isDark
    ? 'text-slate-300 bg-slate-800 border-slate-700'
    : 'text-slate-700 bg-slate-100 border-slate-300';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
        colors[platform] || fallbackStyle
      }`}
    >
      {platform}
    </span>
  );
};