
import React, { useState } from 'react';
import { blockchainService } from '../services/blockchainMock';
import { Certificate } from '../types';

const Verifier: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<Certificate | null | 'NOT_FOUND'>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsVerifying(true);
    setResult(null);
    const cert = await blockchainService.verifyCertificate(query.trim());
    setResult(cert || 'NOT_FOUND');
    setIsVerifying(false);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 animate-fadeIn">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600/10 rounded-3xl mb-6 border border-indigo-500/20 shadow-inner">
          <span className="text-4xl">🛡️</span>
        </div>
        <h2 className="text-3xl font-extrabold mb-3 tracking-tight">Credential Validator</h2>
        <p className="text-slate-400 px-4">
          Instantly verify the integrity of an academic record against the blockchain ledger.
        </p>
      </div>

      <div className="glass p-6 sm:p-10 rounded-[2.5rem] shadow-2xl border border-white/5">
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="relative group">
            <label className="block text-[10px] font-black uppercase tracking-[0.2em] mb-3 text-slate-500 pl-1">
              Certificate Hash or Serial ID
            </label>
            <div className="relative">
              <input
                className="w-full bg-slate-900/80 border border-slate-700/50 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm transition-all focus:bg-slate-900 group-hover:border-slate-600"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="CERT-001 or 0x..."
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-5.09 3.393-9.51 7.23-12.428" />
                </svg>
              </span>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isVerifying || !query}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-indigo-600/30 active:scale-[0.98] disabled:opacity-40 disabled:scale-100"
          >
            {isVerifying ? 'SEARCHING LEDGER...' : 'VALIDATE CREDENTIAL'}
          </button>
        </form>

        {result === 'NOT_FOUND' && (
          <div className="mt-8 p-6 bg-red-500/5 border border-red-500/20 rounded-3xl text-center animate-shake">
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl">⚠️</span>
            </div>
            <h3 className="text-lg font-bold text-red-400 mb-1">Record Not Found</h3>
            <p className="text-slate-400 text-sm">The queried ID does not exist in our historical ledger records. Check for typos or verify the source.</p>
          </div>
        )}

        {result && typeof result === 'object' && (
          <div className="mt-8 space-y-4 animate-slideUp">
            <div className="p-6 bg-green-500/5 border border-green-500/20 rounded-3xl">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center text-green-400 border border-green-500/30">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-green-400">Authentic Record</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Cryptographic Match Found</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 uppercase font-black">Recipient</p>
                  <p className="font-bold text-slate-100">{result.studentName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 uppercase font-black">Qualification</p>
                  <p className="font-bold text-slate-100">{result.degreeName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 uppercase font-black">Issue Authority</p>
                  <p className="font-bold text-slate-100 text-sm">{result.institution}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 uppercase font-black">Final Grade</p>
                  <p className="font-bold text-green-400">{result.grade}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/50">
                <p className="text-[9px] text-slate-600 font-mono break-all leading-tight">
                  BLOCK_HASH: {result.hash}
                </p>
              </div>
            </div>

            <button className="w-full p-4 bg-slate-800/30 rounded-2xl flex items-center justify-center space-x-2 border border-slate-700/50 hover:bg-slate-800 transition-colors text-xs font-bold text-slate-400">
              <span>📥</span>
              <span>DOWNLOAD CRYPTOGRAPHIC PROOF (.PDF)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Verifier;
