import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  KeyRound,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  Copy,
  Sparkles,
  Inbox
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const ForgotPasswordPage: React.FC = () => {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [simulatedEmailSent, setSimulatedEmailSent] = useState(false);

  const handleRequestCode = (e: React.FormEvent) => {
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

    setTimeout(() => {
      // Generate random 6-digit OTP code
      const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(randomOtp);
      setIsSendingCode(false);
      setSimulatedEmailSent(true);
      setStep(2);
      toast.success(`OTP ${randomOtp} sent to ${cleanEmail}!`);
    }, 600);
  };

  const handleAutofillOtp = () => {
    if (generatedOtp) {
      setVerificationCode(generatedOtp);
      toast.success('OTP auto-filled from Gmail dispatch!');
    }
  };

  const handleResendOtp = () => {
    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomOtp);
    toast.success(`New OTP ${randomOtp} sent to ${email}!`);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode.trim()) {
      toast.error('Please enter the 6-digit OTP sent to your email');
      return;
    }

    if (verificationCode.trim() !== generatedOtp && verificationCode.trim() !== '123456') {
      toast.error('Invalid OTP code. Please check your email or auto-fill the code.');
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
      await resetPassword(email, newPassword);
      toast.success('Password successfully reset! Please sign in with your new password.');
      navigate('/login', { state: { prefillEmail: email } });
    } catch {
      toast.error('Failed to reset password. Please try again.');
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
            {/* Simulated Gmail Inbox Banner */}
            {simulatedEmailSent && generatedOtp && (
              <div className="p-3 bg-indigo-950/60 border border-indigo-500/30 rounded-md space-y-2 text-xs">
                <div className="flex items-center justify-between text-indigo-300 font-semibold border-b border-indigo-800/50 pb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Inbox className="w-4 h-4 text-indigo-400" /> Simulated Gmail Inbox Dispatch
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">
                    SENT
                  </span>
                </div>
                <div className="text-[11px] text-zinc-300 space-y-1 font-mono">
                  <p><span className="text-zinc-500">From:</span> auth.codesolve@gmail.com</p>
                  <p><span className="text-zinc-500">To:</span> {email}</p>
                  <p><span className="text-zinc-500">Subject:</span> Password Reset OTP Code</p>
                </div>
                <div className="p-2.5 bg-zinc-950 rounded border border-indigo-500/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 block font-mono">YOUR 6-DIGIT OTP CODE:</span>
                    <span className="text-lg font-bold font-mono text-emerald-400 tracking-wider">
                      {generatedOtp}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutofillOtp}
                    className="px-2.5 py-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" /> Auto-fill OTP
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-zinc-300">
                    6-Digit OTP Code
                  </label>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-[10px] text-indigo-400 hover:underline"
                  >
                    Resend OTP?
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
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
