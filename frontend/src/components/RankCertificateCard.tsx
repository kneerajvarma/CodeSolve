import React from 'react';
import { Trophy, Award, ShieldCheck, Sparkles, CheckCircle2, Globe, Code2, QrCode } from 'lucide-react';

export interface RankCertificateData {
  username: string;
  globalRank?: number;
  rating?: number;
  solvedCount?: number;
  countryRank?: number;
  contestTitle?: string;
  contestRank?: number;
  rankCategory?: string;
  issueDate?: string;
  certId?: string;
}

interface RankCertificateCardProps {
  data: RankCertificateData;
  className?: string;
}

export const RankCertificateCard: React.FC<RankCertificateCardProps> = ({
  data,
  className = '',
}) => {
  const {
    username,
    globalRank = 128,
    rating = 1850,
    solvedCount = 142,
    contestTitle,
    contestRank,
    rankCategory,
    issueDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    certId = 'CC-CERT-2026-8942',
  } = data;

  const getStarDetails = (score: number) => {
    if (score >= 2500) return { stars: '7★', title: '7-Star (Grandmaster)', color: 'text-red-500', badge: 'Grandmaster' };
    if (score >= 2200) return { stars: '6★', title: '6-Star (Master)', color: 'text-orange-500', badge: 'Master' };
    if (score >= 2000) return { stars: '5★', title: '5-Star (Candidate Master)', color: 'text-yellow-400', badge: 'Candidate Master' };
    if (score >= 1800) return { stars: '4★', title: '4-Star (Expert)', color: 'text-purple-400', badge: 'Expert' };
    if (score >= 1600) return { stars: '3★', title: '3-Star (Specialist)', color: 'text-blue-400', badge: 'Specialist' };
    if (score >= 1400) return { stars: '2★', title: '2-Star (Pupil)', color: 'text-emerald-400', badge: 'Pupil' };
    return { stars: '1★', title: '1-Star (Beginner)', color: 'text-slate-400', badge: 'Beginner' };
  };

  const starInfo = getStarDetails(rating);
  const verifyUrl = `${window.location.origin}/certificate/verify/${certId}`;
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyUrl)}&color=fbbf24&bgcolor=09090b`;

  return (
    <div
      id="rank-certificate-card"
      className={`relative p-8 rounded-2xl border-4 border-amber-400/80 shadow-2xl overflow-hidden font-sans select-none bg-gradient-to-b from-amber-950/30 via-zinc-900 to-zinc-950 text-slate-100 ${className}`}
    >
      {/* Decorative Ornaments in corners */}
      <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-amber-400/80 pointer-events-none" />
      <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-amber-400/80 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-amber-400/80 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-amber-400/80 pointer-events-none" />

      {/* Subtle watermark CodeChef emblem background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <Code2 className="w-96 h-96 text-amber-300" />
      </div>

      <div className="relative space-y-6">
        {/* CodeChef Certificate Header Banner */}
        <div className="flex flex-col items-center text-center space-y-2 border-b border-amber-500/30 pb-5">
          <div className="flex items-center gap-2 mb-1">
            <div className="p-2 rounded-xl bg-amber-500 text-zinc-950 font-black shadow-lg shadow-amber-500/20">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="font-extrabold tracking-widest text-base uppercase text-amber-300 font-mono">
              CODECHEF
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight uppercase bg-gradient-to-r from-amber-300 via-amber-100 to-amber-400 bg-clip-text text-transparent">
            {contestTitle ? 'CodeChef Contest Certificate' : rankCategory ? `CodeChef ${rankCategory} Certificate` : 'CodeChef Rank Certificate'}
          </h2>
          
          <p className="text-xs uppercase font-mono tracking-widest font-semibold text-amber-200/90">
            OFFICIAL CODECHEF COMPETITIVE PROGRAMMING RECOGNITION
          </p>
        </div>

        {/* Recipient Statement */}
        <div className="text-center space-y-3">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">This is officially presented to</p>
          <div className="py-1">
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-wide border-b-2 border-dashed border-amber-400/50 inline-block px-6 py-0.5">
              {username}
            </h3>
          </div>
          <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
            For outstanding performance and algorithmic mastery on the official <strong>CodeChef</strong> competitive platform.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
          <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider block opacity-80 font-bold">
              {contestTitle ? 'Contest Rank' : rankCategory || 'Global Rank'}
            </span>
            <span className="text-xl font-black font-mono">
              #{contestRank || globalRank}
            </span>
          </div>

          <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider block opacity-80">CodeChef Rating</span>
            <span className="text-xl font-black font-mono">
              {rating} <span className="text-xs font-semibold">({starInfo.stars})</span>
            </span>
          </div>

          <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider block opacity-80">Title Division</span>
            <span className="text-sm font-bold truncate block">
              {starInfo.badge}
            </span>
          </div>

          <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider block opacity-80">Problems Solved</span>
            <span className="text-xl font-black font-mono">
              {solvedCount}+
            </span>
          </div>
        </div>

        {/* Verification, Seal & QR Code Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-amber-500/30 text-xs">
          
          {/* Official CodeChef Seal Graphic */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 text-zinc-950 flex items-center justify-center font-black shadow-lg shadow-amber-500/20 shrink-0 border-2 border-amber-300">
              <Award className="w-7 h-7" />
            </div>
            <div className="text-left font-mono">
              <p className="font-bold text-white text-xs flex items-center gap-1">
                Verified CodeChef Seal <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </p>
              <p className="text-[10px] text-slate-400">ID: {certId}</p>
              <p className="text-[10px] text-slate-400">Issued: {issueDate}</p>
            </div>
          </div>

          {/* Verification QR Code Box */}
          <div className="flex items-center gap-2.5 p-2 px-3 rounded-xl bg-zinc-950 border border-amber-500/40 shrink-0 shadow-md">
            <div className="w-12 h-12 bg-zinc-900 rounded-lg overflow-hidden border border-amber-500/30 flex items-center justify-center p-0.5">
              <img
                src={qrApiUrl}
                alt="Scan QR to verify CodeChef Rank"
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback if image network fails
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="text-left font-mono space-y-0.5">
              <p className="text-[10px] font-extrabold text-amber-300 uppercase flex items-center gap-1">
                <QrCode className="w-3 h-3 text-amber-400" /> Scan QR to Verify
              </p>
              <p className="text-[9px] text-slate-400 leading-tight">Official Verification Link</p>
            </div>
          </div>

          {/* CodeChef Official Signature Block */}
          <div className="text-center sm:text-right font-mono">
            <div className="inline-block border-b border-slate-600 px-6 pb-1 font-serif text-sm italic text-amber-300 font-bold">
              CodeChef Academic Council
            </div>
            <p className="text-[10px] text-slate-400 uppercase font-semibold mt-1">
              Director, CodeChef Division
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
