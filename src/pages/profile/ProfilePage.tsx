import React, { useState } from 'react';
import { User as UserIcon, Mail, Key, Save, Lock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import toast from 'react-hot-toast';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();

  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const AVATAR_PRESETS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      toast.error('Username and email cannot be empty');
      return;
    }

    setIsSavingProfile(true);
    setTimeout(() => {
      updateUser({ username, email, avatarUrl });
      setIsSavingProfile(false);
      toast.success('Profile settings saved successfully');
    }, 300);
  };

  const handleChangePassword = (e: React.FormEvent) => {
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
    setTimeout(() => {
      setIsChangingPassword(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Security password updated successfully');
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-zinc-100 flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-indigo-400" />
          Developer Profile & Settings
        </h1>
        <p className="text-xs text-zinc-400 mt-1">Manage personal account details, avatar, and security preferences.</p>
      </div>

      {/* User Header Summary Card */}
      <Card className="flex flex-col sm:flex-row items-center gap-5 p-5">
        <img
          src={avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
          alt="Avatar"
          className="w-16 h-16 rounded-lg object-cover ring-1 ring-zinc-700"
        />
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-lg font-bold text-zinc-100">{user?.username}</h2>
          <p className="text-xs text-zinc-400 flex items-center gap-1.5 justify-center sm:justify-start">
            <Mail className="w-3.5 h-3.5 text-zinc-500" /> {user?.email}
          </p>
          <div className="flex items-center gap-2 pt-1 text-[11px] font-mono">
            <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {user?.solvedCount || 42} Problems Solved
            </span>
            <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Global Rank #{user?.globalRank || 128}
            </span>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Settings Form */}
        <Card className="p-5 space-y-4">
          <h3 className="font-bold text-zinc-100 flex items-center gap-2 text-sm border-b border-zinc-800 pb-3">
            <UserIcon className="w-4 h-4 text-indigo-400" /> Account Details
          </h3>

          <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1.5">Avatar Presets</label>
              <div className="flex items-center gap-2.5">
                {AVATAR_PRESETS.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setAvatarUrl(url);
                      toast.success(`Selected Avatar #${idx + 1}`);
                    }}
                    className={`p-0.5 rounded transition-all cursor-pointer ${
                      avatarUrl === url ? 'ring-2 ring-indigo-500' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Preset ${idx + 1}`} className="w-8 h-8 rounded object-cover" />
                  </button>
                ))}
              </div>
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
          <h3 className="font-bold text-zinc-100 flex items-center gap-2 text-sm border-b border-zinc-800 pb-3">
            <Key className="w-4 h-4 text-amber-400" /> Security
          </h3>

          <form onSubmit={handleChangePassword} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">New Password</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-mono text-[11px] font-medium uppercase mb-1">Confirm Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
              />
            </div>

            <Button
              type="submit"
              variant="secondary"
              className="w-full mt-2"
              isLoading={isChangingPassword}
              icon={<Lock className="w-3.5 h-3.5 text-amber-400" />}
            >
              Update Password
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
