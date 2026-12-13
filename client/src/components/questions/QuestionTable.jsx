import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  ExternalLink,
  Edit2,
  Trash2,
  Star,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DifficultyBadge,
  StatusBadge,
  PlatformBadge,
} from '../common/Badge.jsx';

export const QuestionTable = ({
  questions = [],
  pagination,
  onPageChange,
  onEdit,
  onDelete,
  onToggleStatus,
  onToggleRevision,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (questions.length === 0) {
    return null;
  }

  const borderClass = isDark
    ? 'border-slate-800'
    : 'border-slate-200';

  const dividerClass = isDark
    ? 'divide-slate-800/80'
    : 'divide-slate-200';

  return (
    <div
      className={`border rounded-2xl overflow-hidden shadow-xl ${
        isDark
          ? 'bg-[#111827] border-slate-800'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr
              className={`border-b text-xs font-semibold uppercase tracking-wide ${
                isDark
                  ? 'border-slate-800 bg-slate-900/60 text-slate-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              <th className="py-3.5 px-4 w-12 text-center">Rev</th>
              <th className="py-3.5 px-4">Problem</th>
              <th className="py-3.5 px-4">Topic</th>
              <th className="py-3.5 px-4">Difficulty</th>
              <th className="py-3.5 px-4">Platform</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className={`divide-y ${dividerClass}`}>
            {questions.map((q) => {
              const formattedDate = q.dateSolved
                ? new Date(q.dateSolved).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : '—';

              return (
                <tr
                  key={q._id}
                  className={`transition-colors group ${
                    isDark
                      ? 'hover:bg-slate-800/30'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  {/* Revision Star */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => onToggleRevision(q)}
                      className={`p-1 rounded transition-colors ${
                        isDark
                          ? 'hover:bg-slate-700'
                          : 'hover:bg-slate-100'
                      }`}
                      title={
                        q.needsRevision
                          ? 'Flagged for revision'
                          : 'Mark for revision'
                      }
                    >
                      <Star
                        className={`w-4 h-4 transition-colors ${
                          q.needsRevision
                            ? 'text-amber-400 fill-amber-400'
                            : isDark
                              ? 'text-slate-500 hover:text-slate-300'
                              : 'text-slate-400 hover:text-slate-700'
                        }`}
                      />
                    </button>
                  </td>

                  {/* Problem Title */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`font-semibold transition-colors ${
                          isDark
                            ? 'text-slate-100 group-hover:text-indigo-300'
                            : 'text-slate-900 group-hover:text-indigo-600'
                        }`}
                      >
                        {q.title}
                      </span>

                      {q.problemUrl && (
                        <a
                          href={q.problemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`transition-colors ${
                            isDark
                              ? 'text-slate-400 hover:text-indigo-300'
                              : 'text-slate-500 hover:text-indigo-600'
                          }`}
                          title="Open problem link"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {q.revisionNotes && (
                      <p className="text-[11px] text-amber-500 mt-0.5 truncate max-w-sm">
                        ⚠️ {q.revisionNotes}
                      </p>
                    )}
                  </td>

                  {/* Topic */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        isDark
                          ? 'bg-slate-900 text-slate-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {q.topic}
                    </span>
                  </td>

                  {/* Difficulty */}
                  <td className="py-3.5 px-4">
                    <DifficultyBadge difficulty={q.difficulty} />
                  </td>

                  {/* Platform */}
                  <td className="py-3.5 px-4">
                    <PlatformBadge platform={q.platform} />
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(q)}
                      title="Click to toggle status"
                      className="hover:opacity-80 transition-opacity"
                    >
                      <StatusBadge status={q.status} />
                    </button>
                  </td>

                  {/* Date and Time */}
                  <td
                    className={`py-3.5 px-4 text-xs whitespace-nowrap ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    <div>{formattedDate}</div>

                    {q.timeTakenMinutes > 0 && (
                      <div
                        className={`text-[11px] flex items-center gap-1 mt-0.5 ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {q.timeTakenMinutes}m
                      </div>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(q)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isDark
                            ? 'text-slate-300 hover:text-white hover:bg-slate-700'
                            : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100'
                        }`}
                        title="Edit question"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(q._id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isDark
                            ? 'text-slate-300 hover:text-rose-400 hover:bg-rose-500/10'
                            : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                        }`}
                        title="Delete question"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t text-xs ${
            isDark
              ? 'bg-slate-900/60 border-slate-800 text-slate-300'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <div>
            Showing{' '}
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {(pagination.page - 1) * pagination.limit + 1}
            </span>
            {' '}to{' '}
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {Math.min(
                pagination.page * pagination.limit,
                pagination.total
              )}
            </span>
            {' '}of{' '}
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {pagination.total}
            </span>
            {' '}questions
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className={`p-1.5 rounded-lg border disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${
                isDark
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className={`font-mono px-2 font-medium ${
              isDark ? 'text-slate-200' : 'text-slate-700'
            }`}>
              Page {pagination.page} / {pagination.totalPages}
            </span>

            <button
              type="button"
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className={`p-1.5 rounded-lg border disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${
                isDark
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};