
import React, { useState } from 'react';
import { Certificate } from '../types';
import { geminiService } from '../services/geminiService';

interface CertificateCardProps {
  certificate: Certificate;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ certificate }) => {
  const [audit, setAudit] = useState<string | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  const handleAudit = async () => {
    setIsAuditing(true);
    const result = await geminiService.auditCertificate(certificate);
    setAudit(result);
    setIsAuditing(false);
  };

  const copyId = () => {
    navigator.clipboard.writeText(certificate.id);
    alert('Credential ID copied to clipboard!');
  };

  return (
    <div className="glass rounded-3xl overflow-hidden border border-slate-700/50 hover:border-indigo-500/30 transition-all duration-500 group">
      <div className="h-1.5 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
      
      <div className="p-6 sm:p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700 group-hover:bg-slate-700 transition-colors">
            <span className="text-2xl">🎓</span>
          </div>
          <div className="text-right">
            <span className="text-[9px] font-black tracking-[0.2em] text-indigo-400 uppercase bg-indigo-400/10 px-2 py-0.5 rounded">
              Verified Immutable
            </span>
            <p className="text-[10px] text-slate-500 font-mono mt-2 opacity-60">ID: {certificate.id}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100 mb-1 leading-tight">
              {certificate.degreeName}
            </h3>
            <p className="text-indigo-400 text-sm font-semibold tracking-wide uppercase">{certificate.institution}</p>
          </div>

          <div className="grid grid-cols-2 gap-y-4 gap-x-8 border-y border-slate-700/30 py-4">
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Holder</p>
              <p className="font-medium text-slate-200">{certificate.studentName}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Issue Date</p>
              <p className="font-medium text-slate-200">{certificate.issueDate}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Grade</p>
              <p className="font-bold text-green-400">{certificate.grade}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Network</p>
              <p className="font-medium text-slate-400 text-xs">Mainnet Node</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {certificate.skills.map((skill, i) => (
              <span key={i} className="text-[10px] font-bold bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md border border-slate-700/50">
                {skill}
              </span>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAudit}
              disabled={isAuditing}
              className="flex-1 bg-slate-800 hover:bg-slate-700 py-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 border border-slate-700 transition-all active:scale-95 disabled:opacity-50"
            >
              <span className="text-indigo-400">✨</span>
              <span>{isAuditing ? 'GENERATING AUDIT...' : 'AI CREDENTIAL REVIEW'}</span>
            </button>
            <button 
              onClick={copyId}
              className="px-6 bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl text-xs font-bold transition-all active:scale-95"
            >
              SHARE ID
            </button>
          </div>

          {audit && (
            <div className="mt-2 p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl animate-fadeIn">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs font-black text-indigo-400 uppercase tracking-tighter">AI Analysis</span>
                <div className="h-px flex-1 bg-indigo-500/20"></div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{audit}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificateCard;
