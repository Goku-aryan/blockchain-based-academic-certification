
import React, { useState } from 'react';
import { Certificate } from '../types';
import CertificateCard from './CertificateCard';

interface StudentWalletProps {
  certificates: Certificate[];
}

const StudentWallet: React.FC<StudentWalletProps> = ({ certificates }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = certificates.filter(c => 
    c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.degreeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">Credential Wallet</h2>
          <p className="text-slate-400">View and share your verified academic achievements.</p>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search credentials..."
            className="bg-slate-800 border border-slate-700 rounded-xl px-10 py-2 w-full md:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-3 top-2.5 text-slate-500">🔍</span>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map(cert => (
            <CertificateCard key={cert.id} certificate={cert} />
          ))}
        </div>
      ) : (
        <div className="glass p-12 rounded-3xl text-center">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-xl font-bold">No credentials found</h3>
          <p className="text-slate-400">Try adjusting your search or contact your institution.</p>
        </div>
      )}
    </div>
  );
};

export default StudentWallet;
