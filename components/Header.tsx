
import React from 'react';
import { UserRole } from '../types';

interface HeaderProps {
  activeRole: UserRole;
}

const Header: React.FC<HeaderProps> = ({ activeRole }) => {
  return (
    <header className="h-16 flex items-center justify-between px-8 glass border-b border-slate-700/50 z-10">
      <div className="flex items-center space-x-2">
        <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-800 text-slate-400 uppercase tracking-widest">
          {activeRole}
        </span>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="hidden lg:flex items-center space-x-1 text-sm text-green-400">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span>Blockchain Online</span>
        </div>
        
        <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors">
          Support
        </button>
      </div>
    </header>
  );
};

export default Header;
