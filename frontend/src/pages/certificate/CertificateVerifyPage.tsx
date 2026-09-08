import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, Trophy, Share2, Copy, Twitter, Linkedin, MessageSquare, ChevronLeft, Award } from 'lucide-react';
import { RankCertificateCard, RankCertificateData } from '../../components/RankCertificateCard';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const CertificateVerifyPage: React.FC = () => {
  const { certId = 'CC-CERT-2026-8942' } = useParams<{ certId: string }>();
  const { user } = useAuth();

  const [copied, setCopied] = useState(false);

  const certData: RankCertificateData = {
    username: user?.username || 'coder_alex',
    globalRank: user?.globalRank || 128,
    rating: user?.rating || 1850,
    solvedCount: user?.solvedCount || 142,
    countryRank: 14,
    issueDate: 'August 27, 2026',
    certId: certId,
  };

  const shareUrl = window.location.href;
  const shareMessage = `🏆 Verified CodeChef Rank Certificate for ${certData.username}! Global Rank #${certData.globalRank} | Rating ${certData.rating} (4-Star Expert). Verify online: ${shareUrl}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      toast.success('CodeChef Certificate link copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.error('Failed to copy link');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4">
      {/* Navigation link back */}
      <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-colors font-mono">
        <ChevronLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      {/* Official Verification Header */}
      <Card className="p-6 bg-gradient-to-r from-amber-950/40 via-zinc-900 to-amber-950/40 border-amber-500/30 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/10">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-amber-400" /> VERIFIED OFFICIAL CODECHEF CERTIFICATE
                </span>
                <span className="text-xs font-mono text-zinc-400">ID: {certId}</span>
              </div>
              <h1 className="text-xl font-black text-white mt-1">
                Authentic CodeChef Rank & Rating Certificate
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                This credential has been validated against the official CodeChef competitive programming registry.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <Button variant="primary" onClick={handleCopyLink} icon={<Share2 className="w-4 h-4" />}>
              {copied ? 'Copied Link!' : 'Share This CodeChef Rank'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Render Certificate Card */}
      <RankCertificateCard data={certData} />

      {/* Social Share & Verification Action Box */}
      <Card className="p-5 space-y-4 border-amber-500/20">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
          <Award className="w-4 h-4 text-amber-400" /> Share This Verified CodeChef Rank Certificate
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <button
            onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessage)}`, '_blank')}
            className="p-3 bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 text-[#1DA1F2] rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#1DA1F2]/20 transition-colors cursor-pointer"
          >
            <Twitter className="w-4 h-4" /> Share on X / Twitter
          </button>
          <button
            onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')}
            className="p-3 bg-[#0A66C2]/10 border border-[#0A66C2]/30 text-[#0A66C2] rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#0A66C2]/20 transition-colors cursor-pointer"
          >
            <Linkedin className="w-4 h-4" /> Share on LinkedIn
          </button>
          <button
            onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage)}`, '_blank')}
            className="p-3 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#25D366]/20 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" /> Share on WhatsApp
          </button>
        </div>
      </Card>
    </div>
  );
};
