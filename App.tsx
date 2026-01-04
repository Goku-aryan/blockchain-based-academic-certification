
import React, { useState, useEffect } from 'react';
import { UserRole, Certificate } from './types';
import { blockchainService } from './services/blockchainMock';
import Dashboard from './components/Dashboard';
import Verifier from './components/Verifier';
import IssuerPortal from './components/IssuerPortal';
import StudentWallet from './components/StudentWallet';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const App: React.FC = () => {
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.ISSUER);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const data = await blockchainService.getCertificates();
    setCertificates(data);
    setIsLoading(false);
  };

  const handleIssue = async (cert: Certificate) => {
    await loadData();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0f172a] text-slate-200">
      <Sidebar activeRole={activeRole} onSetRole={setActiveRole} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header activeRole={activeRole} />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeRole === UserRole.ISSUER && (
            <IssuerPortal onIssue={handleIssue} />
          )}
          {activeRole === UserRole.STUDENT && (
            <StudentWallet certificates={certificates} />
          )}
          {activeRole === UserRole.VERIFIER && (activeRole === UserRole.VERIFIER) && (
            <Verifier />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
