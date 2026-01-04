
import React from 'react';
import { UserRole } from '../types';

interface SidebarProps {
  activeRole: UserRole;
  onSetRole: (role: UserRole) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeRole, onSetRole }) => {
  const roles = [
    { id: UserRole.ISSUER, label: 'University Portal', icon: '🏛️' },
    { id: UserRole.STUDENT, label: 'Student Wallet', icon: '🎓' },
    { id: UserRole.VERIFIER, label: 'Employer Verifier', icon: '🔍' },
  ];

  return (
    <aside className="w-64 glass border-r border-slate-700 hidden md:flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold gradient-text tracking-tighter">ChainDegree</h1>
        <p className="text-xs text-slate-400 mt-1">Decentralized Credentials</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSetRole(role.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeRole === role.id
                ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30'
                : 'hover:bg-slate-800/50 text-slate-400'
            }`}
          >
            <span className="text-xl">{role.icon}</span>
            <span className="font-medium">{role.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold">
            JD
          </div>
          <div>
            <p className="text-sm font-medium">Jane Doe</p>
            <p className="text-xs text-slate-500">Connected: MetaMask</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
