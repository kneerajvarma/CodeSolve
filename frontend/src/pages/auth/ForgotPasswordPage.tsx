import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  KeyRound,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  Eye,
  EyeOff,
  RotateCw
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const ForgotPasswordPage: React.FC = () => {
  const { requestForgotPasswordOtp, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      toast.error('Please enter your registered Gmail or email address');
      return;
    }

    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      toast.error('Please enter a valid Gmail address (e.g. user@gmail.com)');
      return;
    }

    setIsSendingCode(true);

    try {
      await requestForgotPasswordOtp(cleanEmail);
      setVerificationCode('');
      setStep(2);
      toast.success(`OTP verification code sent to ${cleanEmail}! Please check your email inbox.`);
    } catch (err: any) {
      const errMsg = err.message || 'Failed to dispatch OTP';
      toast.error(errMsg);
    } finally {
      setIsSendingCode(false);
    }
  };

  const handleResendOtp = async () => {
    if (isResending) return;
    setIsResending(true);
    try {
      await requestForgotPasswordOtp(email);
      toast.success(`New OTP code sent to ${email}! Check your Gmail inbox.`);
    } catch (err: any) {
      toast.error(err.message || 'Failed to resend OTP');
    } finally {
      setIsResending(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode.trim()) {
      toast.error('Please enter the 6-digit OTP sent to your email');
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsResetting(true);
    try {
      await resetPassword(email, verificationCode, newPassword);
      toast.success('Password successfully reset! Please sign in with your new password.');
      navigate('/login', { state: { prefillEmail: email } });
    } catch (err: any) {
      toast.error(err.message || 'Failed to reset password. Please try again.');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-lg p-6 shadow-xl space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-10 h-10 bg-indigo-600 rounded-md flex items-center justify-center text-white mb-2 shadow-lg shadow-indigo-600/20">
            <KeyRound className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">
            Account Recovery via Gmail
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            {step === 1
              ? 'Enter your Gmail address to receive a 6-digit password reset OTP'
              : 'Enter the OTP sent to your Gmail inbox & create a new password'}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleRequestCode} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1">
                Gmail / Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin.codesolve@gmail.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSendingCode}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs rounded-md transition-colors flex items-center justify-center gap-1.5 mt-2 disabled:opacity-50 cursor-pointer shadow-md"
            >
              {isSendingCode ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send OTP to Email</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-2.5 rounded-md bg-indigo-500/10 border border-indigo-500/30 text-xs text-indigo-300 flex items-center justify-between">
              <span>OTP dispatched to <strong>{email}</strong></span>
              <span className="text-indigo-400 font-medium text-[11px]">Check your inbox</span>
            </div>
            <form onSubmit={handleResetPassword} className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-zinc-300">
                    6-Digit OTP Code
                  </label>
                  <button
                    type="button"
                    disabled={isResending}
                    onClick={handleResendOtp}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 font-medium hover:underline flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <RotateCw className={`w-3 h-3 ${isResending ? 'animate-spin' : ''}`} />
                    {isResending ? 'Sending new OTP...' : 'Resend OTP to Email'}
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-3 py-2 text-xs font-mono tracking-widest text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-9 py-2 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-9 py-2 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isResetting}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs rounded-md transition-colors flex items-center justify-center gap-1.5 mt-2 disabled:opacity-50 cursor-pointer shadow-md"
              >
                {isResetting ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify OTP & Reset Password</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        <div className="mt-5 text-center text-xs text-zinc-400 border-t border-zinc-800 pt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="text-zinc-500 hover:text-zinc-300 flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" /> Change Email
          </button>
          <Link to="/login" className="text-indigo-400 hover:underline font-medium">
            Remember Password? Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
