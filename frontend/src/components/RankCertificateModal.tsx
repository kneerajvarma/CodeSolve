import React, { useState } from 'react';
import { X, Share2, Copy, Printer, Check, Twitter, Linkedin, MessageSquare, Trophy, Code2 } from 'lucide-react';
import { RankCertificateCard, RankCertificateData } from './RankCertificateCard';
import { Button } from './ui/Button';
import toast from 'react-hot-toast';

interface RankCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: RankCertificateData;
}

export const RankCertificateModal: React.FC<RankCertificateModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const certId = data.certId || 'CC-CERT-2026-8942';
  const shareUrl = `${window.location.origin}/certificate/verify/${certId}`;
  
  const rankText = data.contestTitle 
    ? `Contest Rank #${data.contestRank || 42} in ${data.contestTitle}`
    : `Global Rank #${data.globalRank || 128} (Rating: ${data.rating || 1850})`;

  const defaultShareMessage = `🏆 Proud to present my official @CodeChef Rank Certificate! ${rankText} on CodeChef platform. Verify my rank here: ${shareUrl} #CodeChef #CompetitiveCoding #Coding`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(defaultShareMessage);
      setCopied(true);
      toast.success('CodeChef share link & caption copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const handleShareTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(defaultShareMessage)}`;
    window.open(twitterUrl, '_blank', 'noopener,noreferrer');
  };

  const handleShareLinkedIn = () => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(linkedInUrl, '_blank', 'noopener,noreferrer');
  };

  const handleShareWhatsApp = () => {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(defaultShareMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handlePrintCertificate = () => {
    toast.success('Preparing CodeChef Rank Certificate for printing/export...');
    const printContent = document.getElementById('rank-certificate-card');
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>CodeChef Rank Certificate - ${data.username}</title>
              <script src="https://cdn.tailwindcss.com"></script>
            </head>
            <body class="bg-zinc-950 p-8 flex items-center justify-center min-h-screen">
              ${printContent.outerHTML}
              <script>
                setTimeout(() => { window.print(); window.close(); }, 500);
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 space-y-0">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-4 px-6 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Official CodeChef Rank Certificate
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
              Verified Achievement
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">

          {/* Render Certificate Card Preview */}
          <RankCertificateCard data={data} />

          {/* SHARE YOUR RANK PANEL */}
          <div className="p-5 bg-gradient-to-r from-amber-950/40 via-zinc-900 to-slate-950 border border-amber-500/30 rounded-xl space-y-4 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-3">
              <div>
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-amber-400" /> Share Your CodeChef Rank & Achievement
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Broadcast your CodeChef competitive rank certificate across social networks or download print-ready copy.
                </p>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={handlePrintCertificate}
                icon={<Printer className="w-3.5 h-3.5 text-amber-400" />}
              >
                Print / Download PDF
              </Button>
            </div>

            {/* Social Share Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={handleShareTwitter}
                className="py-2.5 px-3 bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 border border-[#1DA1F2]/30 text-[#1DA1F2] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Twitter className="w-4 h-4" /> Share on X / Twitter
              </button>

              <button
                onClick={handleShareLinkedIn}
                className="py-2.5 px-3 bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border border-[#0A66C2]/30 text-[#0A66C2] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4" /> Share on LinkedIn
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="py-2.5 px-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" /> Share on WhatsApp
              </button>

              <button
                onClick={handleCopyLink}
                className="py-2.5 px-3 bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/40 text-amber-300 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-400" />}
                {copied ? 'Copied!' : 'Copy Share Link'}
              </button>
            </div>

            {/* Pre-formatted Share Message Box */}
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono space-y-1.5">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Share Caption Template:</span>
              <p className="text-slate-300 text-[11px] leading-relaxed break-all">
                "{defaultShareMessage}"
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Verification URL: {shareUrl}</span>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close Window
          </Button>
        </div>

      </div>
    </div>
  );
};
