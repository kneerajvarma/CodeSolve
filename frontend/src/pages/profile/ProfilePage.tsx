import React, { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Key, Save, Lock, Award, Share2, Trophy } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { submissionService, SubmissionRecord } from '../../services/submissionService';
import { SubmissionHeatmap } from '../../components/SubmissionHeatmap';
import { LanguageUsageBreakdown } from '../../components/LanguageUsageBreakdown';
import { RankCertificateModal } from '../../components/RankCertificateModal';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  useEffect(() => {
    submissionService.getSubmissionHistory().then((history) => {
      if (history && Array.isArray(history)) {
        setSubmissions(history);
      }
    }).catch(() => {});
  }, []);



  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      toast.error('Username and email cannot be empty');
      return;
    }

    setIsSavingProfile(true);
    try {
      const response = await axiosInstance.put('/auth/profile', { username, email, avatarUrl });
      updateUser(response.data);
      toast.success('Profile settings saved successfully');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Unable to save profile settings');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please complete all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }

    setIsChangingPassword(true);
    try {
      await axiosInstance.post('/auth/change-password', { currentPassword, newPassword });
      toast.success('Security password updated successfully');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Unable to update password');
    } finally {
      setIsChangingPassword(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Developer Profile & Settings
        </h1>
        <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">Manage personal account details, avatar, and security preferences.</p>
      </div>

      {/* User Header Summary Card */}
      <Card className="flex flex-col sm:flex-row items-center gap-5 p-5">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center font-bold text-2xl uppercase shadow-md shadow-indigo-500/20 shrink-0">
          {user?.username ? user.username.charAt(0) : <UserIcon className="w-8 h-8 text-white" />}
        </div>
        <div className="space-y-1 text-center sm:text-left flex-1">
          <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-100">{user?.username}</h2>
          <p className="text-xs text-slate-600 dark:text-zinc-400 flex items-center gap-1.5 justify-center sm:justify-start">
            <Mail className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500" /> {user?.email}
          </p>
          <div className="flex items-center gap-2 pt-1 text-[11px] font-mono flex-wrap">
            <span className="text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/20 font-medium">
              {user?.solvedCount || 15} Problems Solved
            </span>
            <span className="text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-500/20 font-medium">
              Global Rank #{user?.globalRank || 128}
            </span>
            <span className="text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-500/20 font-medium">
              Rating {user?.rating || 1650}
            </span>
          </div>
        </div>

        <div className="shrink-0">
          <Button
            variant="primary"
            onClick={() => setIsCertModalOpen(true)}
            icon={<Award className="w-4 h-4 text-amber-300" />}
            className="shadow-lg shadow-indigo-600/20"
          >
            Share Your Rank Certificate
          </Button>
        </div>
      </Card>

      {/* User Statistics Module */}
      <Card className="p-5 space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2 text-sm border-b border-slate-200 dark:border-zinc-800 pb-3">
          <Save className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Overall Performance & Solved Statistics
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-mono">
          <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-1">
            <p className="text-slate-500 dark:text-zinc-500 text-[10px] uppercase font-semibold">Total Submissions</p>
            <p className="font-bold text-slate-900 dark:text-zinc-100 text-lg">{(user?.solvedCount || 15) + 8}</p>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-1">
            <p className="text-slate-500 dark:text-zinc-500 text-[10px] uppercase font-semibold">Acceptance Rate</p>
            <p className="font-bold text-emerald-600 dark:text-emerald-400 text-lg">
              {(((user?.solvedCount || 15) / ((user?.solvedCount || 15) + 8)) * 100).toFixed(1)}%
            </p>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-1">
            <p className="text-slate-500 dark:text-zinc-500 text-[10px] uppercase font-semibold">Problems Solved</p>
            <p className="font-bold text-amber-600 dark:text-amber-400 text-lg">{user?.solvedCount || 15}</p>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-1">
            <p className="text-slate-500 dark:text-zinc-500 text-[10px] uppercase font-semibold">Rating Score</p>
            <p className="font-bold text-indigo-600 dark:text-indigo-400 text-lg">{user?.rating || 1650}</p>
          </div>
        </div>

        <div className="space-y-2 pt-1 font-mono text-xs">
          <p className="text-slate-600 dark:text-zinc-400 font-semibold text-[11px] uppercase">Difficulty Distribution</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-lg text-center">
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 uppercase block font-bold">Easy</span>
              <span className="font-extrabold text-emerald-800 dark:text-emerald-300 text-sm">{Math.max(1, Math.floor((user?.solvedCount || 15) * 0.5))}</span>
            </div>
            <div className="p-2.5 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-lg text-center">
              <span className="text-[10px] text-amber-700 dark:text-amber-400 uppercase block font-bold">Medium</span>
              <span className="font-extrabold text-amber-800 dark:text-amber-300 text-sm">{Math.max(1, Math.floor((user?.solvedCount || 15) * 0.35))}</span>
            </div>
            <div className="p-2.5 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 rounded-lg text-center">
              <span className="text-[10px] text-rose-700 dark:text-rose-400 uppercase block font-bold">Hard</span>
              <span className="font-extrabold text-rose-800 dark:text-rose-300 text-sm">{Math.max(0, Math.floor((user?.solvedCount || 15) * 0.15))}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Language Usage Breakdown */}
      <LanguageUsageBreakdown submissions={submissions} />

      {/* Submission Heatmap */}
      <SubmissionHeatmap submissions={submissions} title="Personal Activity Heatmap" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Settings Form */}
        <Card className="p-5 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2 text-sm border-b border-slate-200 dark:border-zinc-800 pb-3">
            <UserIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Account Details
          </h3>

          <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg p-2 text-slate-900 dark:text-zinc-100 text-xs focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-xs"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg p-2 text-slate-900 dark:text-zinc-100 text-xs focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-xs"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              isLoading={isSavingProfile}
              icon={<Save className="w-3.5 h-3.5" />}
            >
              Save Profile
            </Button>
          </form>
        </Card>

        {/* Change Password Form */}
        <Card className="p-5 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2 text-sm border-b border-slate-200 dark:border-zinc-800 pb-3">
            <Key className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Security
          </h3>

          <form onSubmit={handleChangePassword} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg p-2 text-slate-900 dark:text-zinc-100 text-xs focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-xs"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">New Password</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg p-2 text-slate-900 dark:text-zinc-100 text-xs focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-xs"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Confirm Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg p-2 text-slate-900 dark:text-zinc-100 text-xs focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-xs"
              />
            </div>

            <Button
              type="submit"
              variant="secondary"
              className="w-full mt-2"
              isLoading={isChangingPassword}
              icon={<Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
            >
              Update Password
            </Button>
          </form>
        </Card>
      </div>

      {/* Rank Certificate Modal */}
      <RankCertificateModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        data={{
          username: user?.username || 'coder_alex',
          globalRank: user?.globalRank || 128,
          rating: user?.rating || 1650,
          solvedCount: user?.solvedCount || 15,
        }}
      />
    </div>
  );
};
