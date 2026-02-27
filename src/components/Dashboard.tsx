import React from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Link } from 'react-router-dom';
import { 
  Building, 
  Briefcase, 
  IndianRupee, 
  CheckCircle2, 
  Clock, 
  AlertCircle 
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
  const { language, gps, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks } = useAppStore();
  const t = translations[language];

  const allWorks = [...janSuvidhaWorks, ...nagariSuvidhaWorks, ...thakareWorks];
  
  const totalGPs = gps.length;
  const totalWorks = allWorks.length;
  const totalBudget = allWorks.reduce((acc, work) => acc + (work.approvedAmount || 0), 0);
  const completedWorks = allWorks.filter(w => w.status === 'Completed').length;
  const ongoingWorks = allWorks.filter(w => w.status === 'Ongoing').length;
  const pendingWorks = allWorks.filter(w => w.status === 'Pending').length;

  const stats = [
    { title: t.totalGPs, value: totalGPs.toString(), icon: Building, color: 'bg-blue-500' },
    { title: t.totalWorks, value: totalWorks.toString(), icon: Briefcase, color: 'bg-indigo-500' },
    { title: t.approvedBudget, value: `₹ ${(totalBudget / 10000000).toFixed(2)} Cr`, icon: IndianRupee, color: 'bg-emerald-500' },
    { title: t.completedWorks, value: completedWorks.toString(), icon: CheckCircle2, color: 'bg-teal-500' },
    { title: t.ongoingWorks, value: ongoingWorks.toString(), icon: Clock, color: 'bg-amber-500' },
    { title: t.pendingWorks, value: pendingWorks.toString(), icon: AlertCircle, color: 'bg-rose-500' },
  ];

  const pieData = [
    { name: t.completed, value: completedWorks },
    { name: t.ongoing, value: ongoingWorks },
    { name: t.pending, value: pendingWorks },
  ];

  const jsTotal = janSuvidhaWorks.reduce((acc, w) => acc + (w.approvedAmount || 0), 0) / 10000000;
  const nsTotal = nagariSuvidhaWorks.reduce((acc, w) => acc + (w.approvedAmount || 0), 0) / 10000000;
  const tyTotal = thakareWorks.reduce((acc, w) => acc + (w.approvedAmount || 0), 0) / 10000000;

  const barData = [
    { name: t.janSuvidha, amount: Number(jsTotal.toFixed(2)) },
    { name: t.nagariSuvidha, amount: Number(nsTotal.toFixed(2)) },
    { name: t.thakareYojana, amount: Number(tyTotal.toFixed(2)) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.dashboard}</h1>
        <Link to="/reports" className="bg-[#0b3d91] text-white px-4 py-2 rounded-md shadow-sm hover:bg-blue-800 transition-colors">
          {t.generateReport}
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className={`${stat.color} p-4 rounded-lg text-white shadow-inner`}>
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
                <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-2">{t.workStatus}</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-2">{t.schemeWiseFunds} (Cr)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="amount" fill="#0b3d91" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Notifications / Alerts */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 border-b pb-2">
          <AlertCircle className="h-5 w-5 text-rose-500" />
          {t.deadlineAlerts}
        </h3>
        <div className="space-y-4">
          {[
            { gp: 'Vambori', work: 'Primary School Renovation', days: 5, scheme: 'Thakare Yojana' },
            { gp: 'Kendal', work: 'Anganwadi Construction', days: 12, scheme: 'Jan Suvidha' },
            { gp: 'Digvijay Nagar', work: 'Library Building', days: 15, scheme: 'Nagari Suvidha' },
          ].map((alert, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-rose-50 rounded-lg border border-rose-100">
              <div>
                <p className="font-semibold text-slate-800">{alert.work}</p>
                <p className="text-sm text-slate-600">{alert.gp} • {alert.scheme}</p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
                  {alert.days} Days Left
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
