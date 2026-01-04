
import React from 'react';
import { Role } from '../types';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: 'dashboard' | 'marketplace' | 'inventory') => void;
  userRole: Role;
}

const Navbar: React.FC<NavbarProps> = ({ currentTab, setTab, userRole }) => {
  const isAdminOrSeller = userRole === 'admin' || userRole === 'seller';

  const NavLinks = () => (
    <>
      {isAdminOrSeller && (
        <button
          onClick={() => setTab('dashboard')}
          className={`${currentTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'} px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" /></svg>
          <span className="hidden md:inline">Analytics</span>
        </button>
      )}
      <button
        onClick={() => setTab('marketplace')}
        className={`${currentTab === 'marketplace' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'} px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        <span className="hidden md:inline">Boutique</span>
      </button>
      {isAdminOrSeller && (
        <button
          onClick={() => setTab('inventory')}
          className={`${currentTab === 'inventory' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'} px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
          <span className="hidden md:inline">Mon Stock</span>
        </button>
      )}
    </>
  );

  return (
    <>
      {/* Desktop Header */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => setTab('marketplace')}>
                <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                </div>
                <span className="text-lg font-black text-gray-900 tracking-tighter">NOSTOCK<span className="text-indigo-600">.</span></span>
              </div>
              <div className="ml-8 flex space-x-2">
                <NavLinks />
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
                 <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-around items-center z-[100] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <button onClick={() => setTab('dashboard')} className={`flex flex-col items-center gap-1 ${currentTab === 'dashboard' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" /></svg>
          <span className="text-[10px] font-black uppercase">Stats</span>
        </button>
        <button onClick={() => setTab('marketplace')} className={`flex flex-col items-center gap-1 ${currentTab === 'marketplace' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          <span className="text-[10px] font-black uppercase">Shop</span>
        </button>
        <button onClick={() => setTab('inventory')} className={`flex flex-col items-center gap-1 ${currentTab === 'inventory' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
          <span className="text-[10px] font-black uppercase">Stock</span>
        </button>
      </div>
    </>
  );
};

export default Navbar;
