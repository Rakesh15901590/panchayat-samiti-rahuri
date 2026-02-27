import React from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { dummyJanSuvidhaWorks, dummyNagariSuvidhaWorks, dummyThakareWorks } from '../store/dummyData';
import { X, Building2, Briefcase, IndianRupee, CheckCircle2, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface GPProfileModalProps {
  gpName: string;
  onClose: () => void;
}

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function GPProfileModal({ gpName, onClose }: GPProfileModalProps) {
  const { language } = useAppStore();
  const t = translations[language];

  const jsWorks = dummyJanSuvidhaWorks.filter(w => w.gpName === gpName);
  const nsWorks = dummyNagariSuvidhaWorks.filter(w => w.gpName === gpName);
  const tyWorks = dummyThakareWorks.filter(w => w.gpName === gpName);

  const allWorks = [
    ...jsWorks.map(w => ({ ...w, scheme: t.janSuvidha })),
    ...nsWorks.map(w => ({ ...w, scheme: t.nagariSuvidha })),
    ...tyWorks.map(w => ({ ...w, scheme: t.thakareYojana }))
  ];

  const totalWorks = allWorks.length;
  const completed = allWorks.filter(w => w.status === 'Completed').length;
  const ongoing = allWorks.filter(w => w.status === 'Ongoing').length;
  const pending = allWorks.filter(w => w.status === 'Pending').length;

  const totalFunds = 
    jsWorks.reduce((acc, w) => acc + w.approvedAmount, 0) +
    nsWorks.reduce((acc, w) => acc + w.approvedAmount, 0);

  // Calculate utilized funds (assuming completed works have utilized their full approved amount for this demo)
  const utilizedFunds = 
    jsWorks.filter(w => w.status === 'Completed').reduce((acc, w) => acc + w.approvedAmount, 0) +
    nsWorks.filter(w => w.status === 'Completed').reduce((acc, w) => acc + w.approvedAmount, 0);
  
  const remainingFunds = totalFunds - utilizedFunds;
  const utilizationPercentage = totalFunds > 0 ? Math.round((utilizedFunds / totalFunds) * 100) : 0;

  const pieData = [
    { name: t.completed, value: completed },
    { name: t.ongoing, value: ongoing },
    { name: t.pending, value: pending },
  ];

  const stats = [
    { title: t.totalWorks, value: totalWorks, icon: Briefcase, color: 'bg-indigo-500' },
    { title: t.approvedBudget, value: `₹ ${(totalFunds / 100000).toFixed(2)} L`, icon: IndianRupee, color: 'bg-emerald-500' },
    { title: t.completedWorks, value: completed, icon: CheckCircle2, color: 'bg-teal-500' },
    { title: t.ongoingWorks, value: ongoing, icon: Clock, color: 'bg-amber-500' },
    { title: t.pendingWorks, value: pending, icon: AlertCircle, color: 'bg-rose-500' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-[#0b3d91] p-3 rounded-xl text-white">
              <Building2 className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{gpName}</h2>
              <p className="text-sm text-slate-500">{t.gpProfile}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-600 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col items-center text-center">
                  <div className={`${stat.color} p-3 rounded-lg text-white mb-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-xs font-medium text-slate-500 mb-1">{stat.title}</p>
                  <h3 className="text-xl font-bold text-slate-800">{stat.value}</h3>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Fund Utilization Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 col-span-1 lg:col-span-3">
              <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#0b3d91]" />
                {t.fundUtilization}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                  <p className="text-sm font-medium text-slate-500 mb-1">{t.totalFunds}</p>
                  <h4 className="text-2xl font-bold text-[#0b3d91]">₹ {(totalFunds / 100000).toFixed(2)} L</h4>
                </div>
                <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100">
                  <p className="text-sm font-medium text-emerald-600 mb-1">{t.utilizedFunds}</p>
                  <h4 className="text-2xl font-bold text-emerald-700">₹ {(utilizedFunds / 100000).toFixed(2)} L</h4>
                </div>
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                  <p className="text-sm font-medium text-amber-600 mb-1">{t.remainingFunds}</p>
                  <h4 className="text-2xl font-bold text-amber-700">₹ {(remainingFunds / 100000).toFixed(2)} L</h4>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-600">Utilization Progress</span>
                  <span className="text-[#0b3d91]">{utilizationPercentage}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div 
                    className="bg-[#0b3d91] h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${utilizationPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 col-span-1">
              <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-2">{t.workStatus}</h3>
              <div className="h-[250px]">
                {totalWorks > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400">
                    No data available
                  </div>
                )}
              </div>
            </div>

            {/* Works List */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 col-span-1 lg:col-span-2">
              <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Recent Works</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Scheme</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Work Name</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {allWorks.length > 0 ? (
                      allWorks.map((work, idx) => {
                        const colors = {
                          'Completed': 'bg-emerald-100 text-emerald-800',
                          'Ongoing': 'bg-amber-100 text-amber-800',
                          'Pending': 'bg-rose-100 text-rose-800',
                        };
                        const colorClass = colors[work.status as keyof typeof colors] || 'bg-slate-100 text-slate-800';
                        
                        return (
                          <tr key={idx} className="hover:bg-slate-50">
                            <td className="px-4 py-3 text-sm font-medium text-[#0b3d91]">{work.scheme}</td>
                            <td className="px-4 py-3 text-sm text-slate-700">{work.workName}</td>
                            <td className="px-4 py-3 text-sm">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colorClass}`}>
                                {work.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={3} className="px-4 py-8 text-center text-slate-500">
                          No works found for this Gram Panchayat.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
