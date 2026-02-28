import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { motion } from 'motion/react';
import { 
  Building2, 
  Search, 
  ChevronRight, 
  PieChart as PieChartIcon, 
  Activity,
  MapPin,
  ArrowRight,
  TrendingUp,
  Target
} from 'lucide-react';
import GPProfileModal from './GPProfileModal';

export default function GramPanchayats() {
  const { language, gps, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks } = useAppStore();
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGP, setSelectedGP] = useState<string | null>(null);

  const filteredGPs = gps.filter(gp => 
    gp.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getGPStats = (gpName: string) => {
    const jsWorks = janSuvidhaWorks.filter(w => w.gpName === gpName);
    const nsWorks = nagariSuvidhaWorks.filter(w => w.gpName === gpName);
    const tyWorks = thakareWorks.filter(w => w.gpName === gpName);

    const totalWorks = jsWorks.length + nsWorks.length + tyWorks.length;
    
    const completed = 
      jsWorks.filter(w => w.status === 'Completed').length +
      nsWorks.filter(w => w.status === 'Completed').length +
      tyWorks.filter(w => w.status === 'Completed').length;

    const totalFunds = 
      jsWorks.reduce((acc, w) => acc + w.approvedAmount, 0) +
      nsWorks.reduce((acc, w) => acc + w.approvedAmount, 0);

    return { totalWorks, completed, totalFunds };
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t.gramPanchayats}</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Directory of all Gram Panchayats in Rahuri Taluka</p>
        </div>
        
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#FF9933] transition-colors" />
          <input
            type="text"
            placeholder={t.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-2.5 bg-white border-2 border-slate-200 rounded-2xl focus:border-[#FF9933]/20 focus:ring-4 focus:ring-[#FF9933]/5 outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGPs.map((gp, idx) => {
          const stats = getGPStats(gp);
          const completionRate = stats.totalWorks > 0 ? Math.round((stats.completed / stats.totalWorks) * 100) : 0;
          
          return (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedGP(gp)}
              className="group glass-card rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl flex items-center justify-center text-[#FF9933] shadow-inner group-hover:scale-110 transition-transform duration-500">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-lg leading-none">{gp}</h3>
                    <div className="flex items-center gap-1 mt-1.5 text-slate-400">
                      <MapPin className="h-3 w-3" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Rahuri Taluka</span>
                    </div>
                  </div>
                </div>
                <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#FF9933] group-hover:text-white transition-all duration-300">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completion Rate</p>
                    <p className="text-2xl font-black text-slate-900">{completionRate}%</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs">
                      <TrendingUp className="h-3 w-3" />
                      <span>On Track</span>
                    </div>
                  </div>
                </div>

                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${completionRate}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-[#0b3d91] to-[#FF9933] rounded-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Target className="h-3 w-3" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">{t.totalWorks}</span>
                    </div>
                    <p className="text-sm font-black text-slate-800">{stats.totalWorks}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <PieChartIcon className="h-3 w-3" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">{t.completed}</span>
                    </div>
                    <p className="text-sm font-black text-emerald-600">{stats.completed}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
        
        {filteredGPs.length === 0 && (
          <div className="col-span-full py-20 glass-card rounded-3xl text-center">
            <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-slate-300" />
            </div>
            <p className="text-slate-500 font-bold">No Gram Panchayats found matching your search.</p>
          </div>
        )}
      </div>

      {selectedGP && (
        <GPProfileModal gpName={selectedGP} onClose={() => setSelectedGP(null)} />
      )}
    </div>
  );
}
