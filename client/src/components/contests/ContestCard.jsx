import React from 'react';
import { Calendar, Clock, Bookmark, ExternalLink } from 'lucide-react';
import { PlatformBadge } from '../common/Badge.jsx';
import { CountdownTimer } from './CountdownTimer.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

export const ContestCard = ({ contest, onToggleBookmark }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const startDate = new Date(contest.startTime);

  const formattedDate = startDate.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const formattedTime = startDate.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });

  const durationHours = (contest.durationSeconds / 3600)
    .toFixed(1)
    .replace('.0', '');

  return (
    <div
      className={`border rounded-2xl p-5 transition-all flex flex-col justify-between group shadow-lg ${
        isDark
          ? 'bg-[#111827] border-slate-800 hover:border-slate-700'
          : 'bg-white border-slate-200 hover:border-indigo-300 shadow-slate-200/60'
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <PlatformBadge platform={contest.platform} />

          <button
            type="button"
            onClick={() => onToggleBookmark(contest)}
            className={`p-1.5 rounded-lg border transition-colors ${
              contest.isBookmarked
                ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-500'
                : isDark
                  ? 'border-slate-700 text-slate-400 hover:text-slate-200 hover:border-slate-500'
                  : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-400'
            }`}
            title={contest.isBookmarked ? 'Bookmarked' : 'Bookmark this contest'}
            aria-label={contest.isBookmarked ? 'Remove bookmark' : 'Bookmark contest'}
          >
            <Bookmark
              className={`w-4 h-4 ${
                contest.isBookmarked ? 'fill-indigo-400' : ''
              }`}
            />
          </button>
        </div>

        <h4
          className={`text-base font-bold transition-colors line-clamp-2 mb-3 ${
            isDark
              ? 'text-white group-hover:text-indigo-300'
              : 'text-slate-900 group-hover:text-indigo-600'
          }`}
        >
          {contest.title}
        </h4>

        <div
          className={`space-y-1.5 text-xs ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          <div className="flex items-center space-x-2">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>{formattedDate} at {formattedTime}</span>
          </div>

          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>Duration: {durationHours} hours</span>
          </div>
        </div>
      </div>

      <div
        className={`mt-5 pt-4 border-t flex items-center justify-between gap-2 ${
          isDark ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <div>
          <CountdownTimer
            targetDate={contest.startTime}
            endDate={contest.endTime}
          />
        </div>

        <a
          href={contest.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            isDark
              ? 'bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white'
              : 'bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white'
          }`}
        >
          <span>Register / Enter</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};