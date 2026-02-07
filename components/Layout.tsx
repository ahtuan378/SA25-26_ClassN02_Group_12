
import React from 'react';
import { Home, Users, Landmark, BookOpen, CreditCard, Settings, LogOut, Menu, UserCircle, ShieldCheck, GraduationCap } from 'lucide-react';
import { translations } from '../constants';
import { Language, Role } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Language;
  setLang: (l: Language) => void;
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, lang, setLang, currentRole, setCurrentRole }) => {
  const t = (key: string) => translations[key]?.[lang] || key;

  const navItems = [
    { id: 'dashboard', label: t('dashboard'), icon: <Home size={20} /> },
    { id: 'org', label: t('orgStructure'), icon: <Landmark size={20} />, adminOnly: true },
    { id: 'users', label: t('userManagement'), icon: <Users size={20} />, adminOnly: true },
    { id: 'curriculum', label: t('curriculum'), icon: <BookOpen size={20} /> },
    { id: 'tuition', label: t('tuition'), icon: <CreditCard size={20} /> },
    { id: 'settings', label: t('settings'), icon: <Settings size={20} /> },
  ];

  const filteredNavItems = navItems.filter(item => !item.adminOnly || currentRole === Role.ADMIN);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex border-r border-slate-800">
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-tight text-yellow-500 uppercase">
            PHENIKAA EDU
          </h1>
        </div>
        <nav className="flex-1 mt-4 px-4 space-y-2">
          {filteredNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center space-x-3 w-full px-4 py-3 text-slate-400 hover:text-red-400 transition-colors">
            <LogOut size={20} />
            <span className="font-medium">{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center md:hidden">
             <Menu className="text-slate-600" />
             <span className="ml-3 font-bold text-slate-800 text-yellow-500">PHENIKAA</span>
          </div>
          
          <div className="flex-1"></div>
          
          <div className="flex items-center space-x-6">
             {/* Role Switcher */}
             <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-2xl border border-slate-200">
                <button 
                  onClick={() => { setCurrentRole(Role.ADMIN); setActiveTab('dashboard'); }}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${currentRole === Role.ADMIN ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-white'}`}
                >
                  <ShieldCheck size={14} />
                  <span>Admin</span>
                </button>
                <button 
                  onClick={() => { setCurrentRole(Role.STUDENT); setActiveTab('dashboard'); }}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${currentRole === Role.STUDENT ? 'bg-yellow-500 text-white shadow-md' : 'text-slate-500 hover:bg-white'}`}
                >
                  <GraduationCap size={14} />
                  <span>Student</span>
                </button>
             </div>

             <div className="flex items-center bg-slate-100 rounded-full p-1 border border-slate-200">
               <button 
                onClick={() => setLang('vi')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'vi' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
               >
                 VN
               </button>
               <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
               >
                 EN
               </button>
             </div>
             <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
                <div className="text-right hidden sm:block">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{currentRole}</p>
                  <p className="text-xs font-bold text-slate-800">{currentRole === Role.ADMIN ? 'Phenikaa Admin' : 'Nguyễn Văn Sinh Viên'}</p>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-sm ${currentRole === Role.ADMIN ? 'bg-blue-600' : 'bg-yellow-500'}`}>
                  {currentRole === Role.ADMIN ? 'PA' : 'SV'}
                </div>
             </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
