import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { translations, TranslationKey } from '../utils/translations';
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
  AlertCircle
} from 'lucide-react';

export default function Layout() {
  const { language, setLanguage, user, setUser, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks } = useAppStore();
  const t = translations[language];
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const pendingWorks = [
    ...janSuvidhaWorks.filter(w => w.status === 'Pending').map(w => ({ ...w, scheme: t.janSuvidha })),
    ...nagariSuvidhaWorks.filter(w => w.status === 'Pending').map(w => ({ ...w, scheme: t.nagariSuvidha })),
    ...thakareWorks.filter(w => w.status === 'Pending').map(w => ({ ...w, scheme: t.thakareYojana }))
  ];

  const navItems = [
    { path: '/', label: 'dashboard', icon: LayoutDashboard },
    { path: '/gps', label: 'gramPanchayats', icon: Building2 },
    { path: '/jan-suvidha', label: 'janSuvidha', icon: FileText },
    { path: '/nagari-suvidha', label: 'nagariSuvidha', icon: FileText },
    { path: '/thakare-yojana', label: 'thakareYojana', icon: FileText },
    { path: '/cashbook', label: 'cashbook', icon: BookOpen },
    { path: '/reports', label: 'reports', icon: BarChart3 },
    { path: '/admin', label: 'adminPanel', icon: Settings },
  ];

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0b3d91] text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Building2 className="h-6 w-6" />
          <span className="font-bold text-lg truncate">{t.portalName}</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'block' : 'hidden'} 
        md:block w-full md:w-64 bg-[#0b3d91] text-white flex-shrink-0 flex flex-col
        fixed md:sticky top-0 h-screen z-50 transition-all duration-300
      `}>
        <div className="p-6 hidden md:flex items-center gap-3 border-b border-blue-800">
          <div className="bg-white p-2 rounded-full text-[#0b3d91]">
            <Building2 className="h-8 w-8" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Rahuri Panchayat</h1>
            <p className="text-xs text-blue-200">Scheme Management</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-white text-[#0b3d91] font-semibold shadow-md' 
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{t[item.label as TranslationKey]}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-blue-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-blue-100 hover:bg-blue-800 hover:text-white rounded-lg transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-40">
          <h2 className="text-xl font-bold text-slate-800 hidden md:block">
            {t.portalName}
          </h2>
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

            <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
              <div className="bg-[#0b3d91] text-white p-1.5 rounded-full">
                <User className="h-4 w-4" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-700">{user?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-6 bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
