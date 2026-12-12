import React from 'react';
import { useTheme } from '../../context/ThemeContext';

import {
  Search,
  Filter,
  RotateCcw,
  ArrowUpDown,
} from 'lucide-react';

const TOPICS = [
  'All',
  'Arrays',
  'Strings',
  'Linked Lists',
  'Trees',
  'Binary Search Trees',
  'Graphs',
  'Dynamic Programming',
  'Greedy',
  'Backtracking',
  'Binary Search',
  'Stack',
  'Queue',
  'Heap',
  'Hashing',
  'Trie',
  'Bit Manipulation',
  'Two Pointers',
  'Sliding Window',
  'Math',
  'Matrix',
  'Design',
];

const PLATFORMS = [
  'All',
  'LeetCode',
  'GeeksforGeeks',
  'CodeStudio',
  'Codeforces',
  'HackerRank',
  'Other',
];

const DIFFICULTIES = [
  'All',
  'Easy',
  'Medium',
  'Hard',
];

const STATUSES = [
  'All',
  'Solved',
  'In Progress',
  'Not Started',
];

export const QuestionFilters = ({
  filters,
  onFilterChange,
  onReset,
}) => {
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  // Theme styles
  const cardClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';

  const inputClass = isDark
    ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-500';

  const labelClass = isDark
    ? 'text-slate-400'
    : 'text-slate-600';

  const selectClass = isDark
    ? 'bg-slate-900 border-slate-700 text-slate-200'
    : 'bg-white border-slate-300 text-slate-900';

  const buttonClass = isDark
    ? 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
    : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200 hover:text-slate-900';

  const dividerClass = isDark
    ? 'border-slate-800'
    : 'border-slate-200';

  return (
    <div
      className={`border rounded-2xl p-4 sm:p-5 mb-6 space-y-4 ${cardClass}`}
    >

      {/* Search + Quick Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">

        {/* Search Input */}
        <div className="relative flex-1">

          <Search
            className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          />

          <input
            type="text"
            placeholder="Search problems by title, pattern, or keyword..."
            value={filters.search || ''}
            onChange={(e) =>
              onFilterChange('search', e.target.value)
            }
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border outline-none transition-colors focus:ring-2 focus:ring-indigo-500/40 ${inputClass}`}
          />

        </div>

        {/* Revision Filter + Reset */}
        <div className="flex items-center space-x-2">

          {/* Revision Needed */}
          <button
            type="button"
            onClick={() =>
              onFilterChange(
                'needsRevision',
                filters.needsRevision === 'true'
                  ? 'All'
                  : 'true'
              )
            }
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center space-x-1.5 ${
              filters.needsRevision === 'true'
                ? 'bg-amber-500/20 text-amber-600 border-amber-500/50'
                : buttonClass
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Revision Needed</span>
          </button>

          {/* Reset Button */}
          <button
            type="button"
            onClick={onReset}
            className={`p-2 rounded-xl border transition-colors ${buttonClass}`}
            title="Reset All Filters"
            aria-label="Reset all filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

        </div>
      </div>

      {/* Dropdown Filters */}
      <div
        className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-3 border-t ${dividerClass}`}
      >

        {/* Topic */}
        <div>

          <label
            className={`block text-[11px] font-semibold uppercase tracking-wider mb-1 ${labelClass}`}
          >
            Topic
          </label>

          <select
            value={filters.topic || 'All'}
            onChange={(e) =>
              onFilterChange('topic', e.target.value)
            }
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs transition-colors outline-none focus:ring-2 focus:ring-indigo-500/40 ${selectClass}`}
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>

        </div>

        {/* Difficulty */}
        <div>

          <label
            className={`block text-[11px] font-semibold uppercase tracking-wider mb-1 ${labelClass}`}
          >
            Difficulty
          </label>

          <select
            value={filters.difficulty || 'All'}
            onChange={(e) =>
              onFilterChange('difficulty', e.target.value)
            }
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs transition-colors outline-none focus:ring-2 focus:ring-indigo-500/40 ${selectClass}`}
          >
            {DIFFICULTIES.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>

        </div>

        {/* Platform */}
        <div>

          <label
            className={`block text-[11px] font-semibold uppercase tracking-wider mb-1 ${labelClass}`}
          >
            Platform
          </label>

          <select
            value={filters.platform || 'All'}
            onChange={(e) =>
              onFilterChange('platform', e.target.value)
            }
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs transition-colors outline-none focus:ring-2 focus:ring-indigo-500/40 ${selectClass}`}
          >
            {PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>

        </div>

        {/* Status */}
        <div>

          <label
            className={`block text-[11px] font-semibold uppercase tracking-wider mb-1 ${labelClass}`}
          >
            Status
          </label>

          <select
            value={filters.status || 'All'}
            onChange={(e) =>
              onFilterChange('status', e.target.value)
            }
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs transition-colors outline-none focus:ring-2 focus:ring-indigo-500/40 ${selectClass}`}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

        </div>

        {/* Sort By */}
        <div>

          <label
            className={`block text-[11px] font-semibold uppercase tracking-wider mb-1 ${labelClass}`}
          >
            Sort Order
          </label>

          <select
            value={`${filters.sortBy || 'dateSolved'}_${filters.sortOrder || 'desc'}`}
            onChange={(e) => {
              const [sortBy, sortOrder] =
                e.target.value.split('_');

              onFilterChange('sortBy', sortBy);
              onFilterChange('sortOrder', sortOrder);
            }}
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs transition-colors outline-none focus:ring-2 focus:ring-indigo-500/40 ${selectClass}`}
          >
            <option value="dateSolved_desc">
              Date (Newest)
            </option>

            <option value="dateSolved_asc">
              Date (Oldest)
            </option>

            <option value="title_asc">
              Title (A-Z)
            </option>

            <option value="title_desc">
              Title (Z-A)
            </option>

            <option value="difficulty_asc">
              Difficulty (Easy-Hard)
            </option>

            <option value="difficulty_desc">
              Difficulty (Hard-Easy)
            </option>
          </select>

        </div>

      </div>
    </div>
  );
};