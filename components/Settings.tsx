
import React from 'react';
import { Globe, Bell, Lock, User, Palette } from 'lucide-react';
import { translations } from '../constants';
import { Language } from '../types';

interface SettingsProps {
  lang: Language;
  setLang: (l: Language) => void;
}

const Settings: React.FC<SettingsProps> = ({ lang, setLang }) => {
  const t = (key: string) => translations[key]?.[lang] || key;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t('settings')}</h2>
          <p className="text-slate-500">Manage your system preferences and personal profile.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
            <button className="w-full flex items-center space-x-3 p-3 rounded-xl bg-blue-50 text-blue-600 font-bold border border-blue-100">
                <User size={18} />
                <span>Profile</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-all font-semibold">
                <Bell size={18} />
                <span>Notifications</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-all font-semibold">
                <Globe size={18} />
                <span>Language & Region</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-all font-semibold">
                <Lock size={18} />
                <span>Security</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-all font-semibold">
                <Palette size={18} />
                <span>Appearance</span>
            </button>
        </div>

        <div className="md:col-span-2 space-y-6">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                    <Globe className="mr-2 text-blue-600" size={20} />
                    {t('language')} Settings
                </h3>
                <div className="space-y-4">
                    <p className="text-sm text-slate-500">Select the primary language for the application interface.</p>
                    <div className="grid grid-cols-2 gap-4">
                        <button 
                            onClick={() => setLang('vi')}
                            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${lang === 'vi' ? 'bg-blue-50 border-blue-600' : 'bg-white border-slate-100 hover:border-slate-200'}`}
                        >
                            <span className="text-2xl mb-2">🇻🇳</span>
                            <span className={`font-bold ${lang === 'vi' ? 'text-blue-700' : 'text-slate-600'}`}>Tiếng Việt</span>
                        </button>
                        <button 
                            onClick={() => setLang('en')}
                            className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${lang === 'en' ? 'bg-blue-50 border-blue-600' : 'bg-white border-slate-100 hover:border-slate-200'}`}
                        >
                            <span className="text-2xl mb-2">🇺🇸</span>
                            <span className={`font-bold ${lang === 'en' ? 'text-blue-700' : 'text-slate-600'}`}>English</span>
                        </button>
                    </div>
                </div>
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                    <User className="mr-2 text-blue-600" size={20} />
                    Account Information
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-2xl border-4 border-white shadow-sm">
                            PA
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-800 text-lg">Phenikaa Admin</h4>
                            <p className="text-slate-500 text-sm">admin@phenikaa-uni.edu.vn</p>
                            <button className="text-xs font-bold text-blue-600 mt-2 hover:underline">Change Photo</button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Full Name</label>
                            <input type="text" defaultValue="Phenikaa Admin" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none font-medium" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Phone</label>
                            <input type="text" defaultValue="+84 24 1234 5678" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none font-medium" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
      </div>
    </div>
  );
};

export default Settings;
