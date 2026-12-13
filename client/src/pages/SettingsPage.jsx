import React, { useState } from 'react';
import {
  Key,
  Moon,
  Sun,
  Save,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { authApi } from '../api/authApi.js';
import { Toast } from '../components/common/Toast.jsx';

const TARGET_ROLES = [
  'Software Development Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Engineer',
  'DevOps / Cloud Engineer',
  'Other',
];

export const SettingsPage = () => {
  const { user, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    name: user?.name || '',
    avatar: user?.avatar || '',
    targetRole: user?.targetRole || 'Software Development Engineer',
    college: user?.college || '',
    graduationYear: user?.graduationYear || '',
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    message: '',
    type: 'success',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await authApi.updateProfile(formData);

      if (res.success && res.data?.user) {
        updateUser(res.data.user);
        setToast({
          message: 'Profile settings updated successfully!',
          type: 'success',
        });
      }
    } catch (err) {
      setToast({
        message: err.message || 'Could not update profile',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const cardClass = isDark
    ? 'bg-[#111827] border-slate-800'
    : 'bg-white border-slate-200';

  const headingClass = isDark
    ? 'text-white'
    : 'text-slate-900';

  const descriptionClass = isDark
    ? 'text-slate-400'
    : 'text-slate-600';

  const labelClass = isDark
    ? 'text-slate-300'
    : 'text-slate-700';

  const inputClass = isDark
    ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400';

  const dividerClass = isDark
    ? 'border-slate-800'
    : 'border-slate-200';

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">

      {/* Toast */}
      {toast.message && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast({ message: '', type: 'success' })
          }
        />
      )}

      {/* Header */}
      <div>
        <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${headingClass}`}>
          Account & Preferences
        </h1>

        <p className={`text-xs sm:text-sm mt-1 ${descriptionClass}`}>
          Manage your personal details, target engineering role,
          and application settings.
        </p>
      </div>

      {/* Personal Information */}
      <div className={`${cardClass} border rounded-2xl p-6 sm:p-8 shadow-xl space-y-6`}>
        <h3 className={`text-sm font-bold uppercase tracking-wider pb-3 border-b ${headingClass} ${dividerClass}`}>
          Personal Information
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name and Avatar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${labelClass}`}>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputClass}`}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${labelClass}`}>
                Profile Avatar URL
              </label>

              <input
                type="url"
                name="avatar"
                value={formData.avatar}
                onChange={handleChange}
                placeholder="https://..."
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputClass}`}
              />
            </div>

          </div>

          {/* Target Role */}
          <div>
            <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${labelClass}`}>
              Target Engineering Role
            </label>

            <select
              name="targetRole"
              value={formData.targetRole}
              onChange={handleChange}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputClass}`}
            >
              {TARGET_ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          {/* College and Graduation Year */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${labelClass}`}>
                College / University
              </label>

              <input
                type="text"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="e.g. Stanford University"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputClass}`}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${labelClass}`}>
                Graduation Year
              </label>

              <input
                type="number"
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleChange}
                placeholder="2025"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${inputClass}`}
              />
            </div>

          </div>

          {/* Save Button */}
          <div className={`pt-3 border-t flex justify-end ${dividerClass}`}>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>
                {loading ? 'Saving...' : 'Save Changes'}
              </span>
            </button>
          </div>

        </form>
      </div>

      {/* Theme Preferences */}
      <div className={`${cardClass} border rounded-2xl p-6 sm:p-8 shadow-xl space-y-4`}>

        <h3 className={`text-sm font-bold uppercase tracking-wider pb-3 border-b ${headingClass} ${dividerClass}`}>
          Interface Theme
        </h3>

        <div className="flex items-center justify-between gap-4">

          <div>
            <p className={`text-sm font-semibold ${headingClass}`}>
              Current Mode: {isDark ? 'Dark Theme' : 'Light Theme'}
            </p>

            <p className={`text-xs mt-1 ${descriptionClass}`}>
              High-contrast developer theme with indigo and cyan accents.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors flex items-center gap-2 ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-500'
                : 'bg-slate-100 border-slate-300 text-slate-800 hover:border-slate-400'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Switch to Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span>Switch to Dark</span>
              </>
            )}
          </button>

        </div>
      </div>

      {/* Gemini API Information */}
      <div className={`${cardClass} border rounded-2xl p-6 sm:p-8 shadow-xl space-y-3`}>

        <div className="flex items-center space-x-2">
          <Key className="w-4 h-4 text-purple-500" />

          <h3 className={`text-sm font-bold uppercase tracking-wider ${headingClass}`}>
            Google Gemini API Configuration
          </h3>
        </div>

        <p className={`text-xs leading-relaxed ${descriptionClass}`}>
          The backend reads the{' '}
          <code className="text-indigo-500 font-mono">GEMINI_API_KEY</code>
          {' '}from your{' '}
          <code className={`font-mono ${headingClass}`}>server/.env</code>
          {' '}file. When an API key is provided, resume analysis
          and interview simulations use Google Gemini. If no key
          is set, the application operates with offline rubric evaluation.
        </p>

        <div className={`p-3 rounded-xl border text-xs ${
          isDark
            ? 'bg-slate-900 border-slate-800 text-slate-300'
            : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <p className="text-green-500 font-semibold">
            ✓ Gemini API Configured
          </p>

          <p className="mt-2">
            Your Gemini API key is securely stored on the backend
            and is not displayed here.
          </p>

          <p className="mt-2">
            Model: Gemini 1.5 Flash
          </p>
        </div>

      </div>

    </div>
  );
};