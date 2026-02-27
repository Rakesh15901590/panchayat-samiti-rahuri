import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Building2, Search, ChevronRight, PieChart as PieChartIcon, Activity } from 'lucide-react';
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.gramPanchayats}</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0b3d91] focus:border-[#0b3d91] outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
          {filteredGPs.map((gp, idx) => {
            const stats = getGPStats(gp);
            return (
              <div 
                key={idx} 
                onClick={() => setSelectedGP(gp)}
                className="group bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-[#0b3d91] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-[#0b3d91]">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg">{gp}</h3>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-[#0b3d91] transition-colors" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-200">
                  <div>
                    <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                      <Activity className="h-3 w-3" /> {t.totalWorks}
                    </p>
                    <p className="font-semibold text-slate-700">{stats.totalWorks}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                      <PieChartIcon className="h-3 w-3" /> {t.completed}
                    </p>
                    <p className="font-semibold text-emerald-600">{stats.completed}</p>
                  </div>
                </div>
              </div>
            );
          })}
          
          {filteredGPs.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500">
              No Gram Panchayats found matching your search.
            </div>
          )}
        </div>
      </div>

      {selectedGP && (
        <GPProfileModal gpName={selectedGP} onClose={() => setSelectedGP(null)} />
      )}
    </div>
  );
}
