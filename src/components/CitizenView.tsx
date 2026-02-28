import React from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Users, Search, MapPin, Building2, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function CitizenView() {
  const { language, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks } = useAppStore();
  const t = translations[language];
  const [searchQuery, setSearchQuery] = React.useState('');

  const allWorks = [
    ...janSuvidhaWorks.map(w => ({ ...w, scheme: t.janSuvidha })),
    ...nagariSuvidhaWorks.map(w => ({ ...w, scheme: t.nagariSuvidha })),
    ...thakareWorks.map(w => ({ ...w, scheme: t.thakareYojana }))
  ];

  const filteredWorks = allWorks.filter(w => 
    w.workName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    w.gpName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-6">
      <div className="text-center space-y-4">
        <div className="inline-flex p-3 bg-blue-100 rounded-2xl text-[#0b3d91] mb-2">
          <Users className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800">{t.citizenView}</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Welcome to the public transparency portal. Here you can track the progress of various development works in Rahuri Taluka.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by Village or Work Name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border-slate-200 rounded-xl py-4 pl-12 pr-4 text-lg focus:ring-2 focus:ring-[#0b3d91] outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorks.map((work, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all group">
            <div className="h-48 bg-slate-100 relative overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${work.id}/400/300`} 
                alt={work.workName}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                  work.status === 'Completed' ? 'bg-emerald-500 text-white' :
                  work.status === 'Ongoing' ? 'bg-amber-500 text-white' :
                  'bg-rose-500 text-white'
                }`}>
                  {work.status}
                </span>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-lg text-[10px] font-medium">
                  {work.scheme}
                </span>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <h3 className="font-bold text-slate-800 line-clamp-2 min-h-[3rem]">{work.workName}</h3>
                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                  <Building2 className="h-4 w-4 text-[#0b3d91]" />
                  <span className="font-medium">{work.gpName}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>View on Map</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Approved Amount</p>
                  <p className="text-sm font-bold text-[#0b3d91]">₹ {work.approvedAmount?.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredWorks.length === 0 && (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
          <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-700">No works found</h3>
          <p className="text-slate-500">Try searching with a different keyword.</p>
        </div>
      )}
    </div>
  );
}
