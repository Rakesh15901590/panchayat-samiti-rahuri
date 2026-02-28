import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { translations, TranslationKey } from '../utils/translations';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  BookOpen, 
  Settings, 
  BarChart3, 
  LogOut, 
  Globe, 
  Bell, 
  User,
  Building2,
  Menu,
  X,
  AlertCircle,
  Search,
  History,
  Users,
  CloudSun,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import ChatAssistant from './ChatAssistant';

export default function Layout() {
  const { language, setLanguage, user, setUser, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks, addAuditLog } = useAppStore();
  const t = translations[language];
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allWorks = [
    ...janSuvidhaWorks.map(w => ({ ...w, scheme: t.janSuvidha })),
    ...nagariSuvidhaWorks.map(w => ({ ...w, scheme: t.nagariSuvidha })),
    ...thakareWorks.map(w => ({ ...w, scheme: t.thakareYojana }))
  ];

  const searchResults = searchQuery.length > 2 
    ? allWorks.filter(w => 
        w.workName.toLowerCase().includes(searchQuery.toLowerCase()) || 
        w.gpName.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const pendingWorks = allWorks.filter(w => w.status === 'Pending');

  const navItems = [
    { path: '/', label: 'dashboard', icon: LayoutDashboard, roles: ['admin', 'operator'] },
    { path: '/gps', label: 'gramPanchayats', icon: Building2, roles: ['admin', 'operator'] },
    { path: '/jan-suvidha', label: 'janSuvidha', icon: FileText, roles: ['admin', 'operator'] },
    { path: '/nagari-suvidha', label: 'nagariSuvidha', icon: FileText, roles: ['admin', 'operator'] },
    { path: '/thakare-yojana', label: 'thakareYojana', icon: FileText, roles: ['admin', 'operator'] },
    { path: '/cashbook', label: 'cashbook', icon: BookOpen, roles: ['admin', 'operator'] },
    { path: '/reports', label: 'reports', icon: BarChart3, roles: ['admin', 'operator'] },
    { path: '/audit-logs', label: 'auditLogs', icon: History, roles: ['admin'] },
    { path: '/citizen-view', label: 'citizenView', icon: Users, roles: ['admin', 'operator'] },
    { path: '/admin', label: 'adminPanel', icon: Settings, roles: ['admin'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role || 'operator'));

  const handleLogout = () => {
    addAuditLog('Logout', 'User logged out');
    setUser(null);
  };

  return (
    <>
      {/* Top Bar - Official Gov Style */}
      <div className="bg-white border-b border-slate-200 py-2 px-4 flex justify-between items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> Government of Maharashtra</span>
          <span className="hidden sm:inline">Digital India</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:text-[#FF9933] cursor-pointer">Skip to main content</span>
          <span className="hover:text-[#FF9933] cursor-pointer">A+</span>
          <span className="hover:text-[#FF9933] cursor-pointer">A-</span>
        </div>
      </div>

      {/* Marquee - Official Gov Style */}
      <div className="bg-[#FF9933] text-white py-1.5 overflow-hidden whitespace-nowrap border-b border-orange-600/20">
        <motion.div 
          animate={{ x: [1000, -2000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="inline-block text-xs font-bold uppercase tracking-wider"
        >
          Welcome to ERP-CONNECT Rahuri Taluka Portal • Latest Updates: Jan Suvidha 2023-24 Funds Released • New GP Added: Brahmani • Digital India Week Celebrations • All Schemes are now being tracked in real-time • 
        </motion.div>
      </div>

      <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
        <ChatAssistant />
        {/* Mobile Header */}
      <div className="md:hidden bg-[#0b3d91] text-white p-4 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-[#FF9933]" />
          <span className="font-bold text-lg truncate">{t.portalName}</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 fixed md:sticky top-0 left-0 h-screen w-72 
        premium-gradient text-white z-50 transition-transform duration-300 ease-in-out
        flex flex-col shadow-2xl
      `}>
        <div className="p-8 flex flex-col items-center border-b border-white/10">
          <motion.div 
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            className="bg-white p-4 rounded-3xl shadow-2xl shadow-orange-500/20 text-[#FF9933] mb-4"
          >
            <Building2 className="h-12 w-12" />
          </motion.div>
          <div className="text-center">
            <h1 className="font-display font-black text-2xl tracking-tighter leading-none">ERP-CONNECT</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-orange-200 font-bold mt-2">Rahuri Taluka</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-1.5 overflow-y-auto">
          {filteredNavItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/15 text-white font-semibold shadow-inner border border-white/10' 
                      : 'text-blue-100 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-5 w-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                    <span className="text-sm tracking-wide">{t[item.label as TranslationKey]}</span>
                  </div>
                  {isActive && (
                    <motion.div layoutId="active-pill" className="h-1.5 w-1.5 rounded-full bg-[#FF9933] shadow-[0_0_8px_rgba(255,153,51,0.8)]" />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/10 bg-black/10">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3.5 w-full text-left text-blue-100 hover:bg-rose-500/20 hover:text-rose-200 rounded-xl transition-all duration-300 group"
          >
            <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-40">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-display font-bold text-slate-800 hidden lg:block">
              {t.portalName}
            </h2>
            
            {/* Weather Widget */}
            <div className="hidden xl:flex items-center gap-3 px-4 py-1.5 bg-slate-100 rounded-2xl border border-slate-200/50">
              <CloudSun className="h-5 w-5 text-amber-500" />
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Rahuri, MH</p>
                <p className="text-xs font-bold text-slate-700 leading-tight">32°C • Sunny</p>
              </div>
            </div>
          </div>

          {/* Global Search */}
          <div className="flex-1 max-w-xl mx-8 relative" ref={searchRef}>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#FF9933] transition-colors" />
              <input 
                type="text" 
                placeholder={t.globalSearch} 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                className="w-full bg-slate-100 border-2 border-transparent rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:bg-white focus:border-[#FF9933]/20 focus:ring-4 focus:ring-[#FF9933]/5 outline-none transition-all shadow-inner"
              />
            </div>

            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                <div className="p-2 border-b border-slate-100 bg-slate-50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Search Results</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {searchResults.map((result, idx) => (
                    <Link 
                      key={idx} 
                      to={result.scheme === t.janSuvidha ? '/jan-suvidha' : result.scheme === t.nagariSuvidha ? '/nagari-suvidha' : '/thakare-yojana'}
                      onClick={() => {
                        setSearchQuery('');
                        setShowSearchResults(false);
                      }}
                      className="block p-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none"
                    >
                      <p className="text-sm font-semibold text-slate-800 line-clamp-1">{result.workName}</p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500">
                        <span className="font-medium text-[#0b3d91]">{result.gpName}</span>
                        <span>•</span>
                        <span>{result.scheme}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 ml-auto">
            {/* Language Toggle */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200">
              <button
                onClick={() => setLanguage('mr')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  language === 'mr' ? 'bg-white text-[#0b3d91] shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                मराठी
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  language === 'en' ? 'bg-white text-[#0b3d91] shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                ENG
              </button>
            </div>

            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative"
              >
                <Bell className="h-5 w-5" />
                {pendingWorks.length > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                    {pendingWorks.length}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">{t.notifications}</h3>
                    <span className="bg-rose-100 text-rose-800 text-xs font-semibold px-2 py-1 rounded-full">
                      {pendingWorks.length} {t.pending}
                    </span>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {pendingWorks.length > 0 ? (
                      <div className="divide-y divide-slate-100">
                        {pendingWorks.map((work, idx) => (
                          <div key={idx} className="p-4 hover:bg-slate-50 transition-colors">
                            <div className="flex gap-3">
                              <div className="mt-0.5">
                                <AlertCircle className="h-5 w-5 text-rose-500" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-800 line-clamp-2">{work.workName}</p>
                                <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                                  <span className="font-medium text-[#0b3d91]">{work.gpName}</span>
                                  <span>•</span>
                                  <span>{work.scheme}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 text-center text-slate-500 text-sm">
                        No pending works found.
                      </div>
                    )}
                  </div>
                  <div className="p-3 border-t border-slate-200 bg-slate-50 text-center">
                    <Link 
                      to="/reports" 
                      onClick={() => setShowNotifications(false)}
                      className="text-sm font-medium text-[#0b3d91] hover:text-blue-800"
                    >
                      View All Reports
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none">{user?.name}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" />
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{user?.role}</p>
                </div>
              </div>
              <button 
                onClick={() => setUser({ ...user, role: user.role === 'admin' ? 'operator' : 'admin', name: user.role === 'admin' ? 'Data Operator' : 'Taluka Admin' })}
                className="relative group"
                title="Switch Role (For Testing)"
              >
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-[#0b3d91] to-[#FF9933] flex items-center justify-center text-white shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform">
                  <User className="h-5 w-5" />
                </div>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-emerald-500 border-2 border-white rounded-full" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8 bg-slate-50/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  </>
  );
}
