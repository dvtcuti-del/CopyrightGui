import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  PlusCircle, 
  FileText, 
  Globe, 
  Moon, 
  Sun, 
  UserCheck, 
  Menu, 
  X, 
  Scale, 
  Cpu, 
  Lock,
  LayoutDashboard,
  ShieldAlert
} from 'lucide-react';
import { Language, UserRole } from '../../types';
import { translations } from '../../data/translations';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  onQuickSearch: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  lang,
  setLang,
  darkMode,
  setDarkMode,
  userRole,
  setUserRole,
  onQuickSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearchInput, setQuickSearchInput] = useState('');
  const t = translations[lang];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearchInput.trim()) {
      onQuickSearch(quickSearchInput.trim());
      setCurrentTab('verify');
    }
  };

  const navItems = [
    { id: 'home', label: t.navHome, icon: Scale },
    { id: 'register', label: t.navRegister, icon: PlusCircle, highlight: true },
    { id: 'verify', label: t.navVerify, icon: Search },
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'dmca', label: t.navDmca, icon: ShieldAlert },
    { id: 'ai-detection', label: 'AI Fingerprint', icon: Cpu },
    { id: 'legal', label: t.navLegal, icon: FileText },
    { id: 'admin', label: t.navAdmin, icon: UserCheck },
    { id: 'security', label: t.navSecurity, icon: Lock },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center space-x-2.5 cursor-pointer group flex-shrink-0"
            onClick={() => setCurrentTab('home')}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base text-slate-900 dark:text-white tracking-tight">
                  Copyright<span className="text-blue-600 dark:text-blue-400">Guard</span>
                </span>
                <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-800/60">
                  LegalTech
                </span>
              </div>
            </div>
          </div>

          {/* Quick Search Input */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center relative w-64 max-w-xs"
          >
            <input
              type="text"
              value={quickSearchInput}
              onChange={(e) => setQuickSearchInput(e.target.value)}
              placeholder="Tra cứu ID, Hash..."
              className="w-full bg-slate-100/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 text-xs rounded-lg pl-8 pr-3 py-1.5 border border-slate-200/80 dark:border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </form>

          {/* Nav Items (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-1 overflow-x-auto py-1 scrollbar-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    item.highlight
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20'
                      : isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls (Role, Language, Dark/Light Mode) */}
          <div className="hidden sm:flex items-center space-x-2 flex-shrink-0">
            {/* Role Switcher */}
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer focus:outline-none"
            >
              <option value="Creator">Creator</option>
              <option value="Copyright Specialist">Specialist</option>
              <option value="Legal Manager">Legal Manager</option>
              <option value="Super Admin">Admin</option>
            </select>

            {/* Language Selector */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
              <Globe className="w-3.5 h-3.5 text-slate-400 mr-1" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="bg-transparent text-slate-700 dark:text-slate-200 text-xs focus:outline-none cursor-pointer font-bold uppercase"
              >
                <option value="vi">VI</option>
                <option value="en">EN</option>
                <option value="zh">ZH</option>
                <option value="ja">JA</option>
              </select>
            </div>

            {/* Dark / Light Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 transition"
              title="Chuyển chế độ giao diện"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 text-slate-600 dark:text-slate-300"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={quickSearchInput}
              onChange={(e) => setQuickSearchInput(e.target.value)}
              placeholder="Tra cứu ID, Hash..."
              className="w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs rounded-lg pl-8 pr-3 py-2 border border-slate-200 dark:border-slate-700"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </form>

          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
            <span className="text-slate-500 font-medium">Quyền hạn:</span>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold px-2 py-1 rounded border border-slate-200 dark:border-slate-700"
            >
              <option value="Creator">Creator</option>
              <option value="Copyright Specialist">Specialist</option>
              <option value="Legal Manager">Legal Manager</option>
              <option value="Super Admin">Admin</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-semibold transition text-left ${
                    item.highlight
                      ? 'bg-blue-600 text-white col-span-2 justify-center'
                      : isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

