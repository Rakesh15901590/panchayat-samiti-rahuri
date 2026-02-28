import React from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Building, 
  Briefcase, 
  IndianRupee, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Activity,
  TrendingUp,
  ArrowUpRight,
  Calendar,
  Plus,
  BookOpen,
  BarChart3,
  Building2,
  ChevronRight,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Download,
  ShieldCheck,
  Globe,
  History,
  Sparkles,
  RefreshCw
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

import { generateDashboardInsights } from '../services/geminiService';

const COLORS = ['#10b981', '#FF9933', '#0b3d91'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 }
  }
};

export default function Dashboard() {
  const { language, gps, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks, user } = useAppStore();
  const t = translations[language];

  const allWorks = [...janSuvidhaWorks, ...nagariSuvidhaWorks, ...thakareWorks];
  
  const totalGPs = gps.length;
  const totalWorks = allWorks.length;
  const totalBudget = allWorks.reduce((acc, work) => acc + (work.approvedAmount || 0), 0);
  const completedWorks = allWorks.filter(w => w.status === 'Completed').length;
  const ongoingWorks = allWorks.filter(w => w.status === 'Ongoing').length;
  const pendingWorks = allWorks.filter(w => w.status === 'Pending').length;

  const stats = [
    { title: t.totalGPs, value: totalGPs, icon: Building, color: 'from-[#0b3d91] to-blue-600', trend: '+2 this year', suffix: '' },
    { title: t.totalWorks, value: totalWorks, icon: Briefcase, color: 'from-[#FF9933] to-orange-600', trend: 'Active projects', suffix: '' },
    { title: t.approvedBudget, value: Number((totalBudget / 10000000).toFixed(2)), icon: IndianRupee, color: 'from-[#0b3d91] to-[#FF9933]', trend: 'Total allocation', suffix: ' Cr' },
    { title: t.completedWorks, value: completedWorks, icon: CheckCircle2, color: 'from-emerald-500 to-emerald-600', trend: 'Success rate: 85%', suffix: '' },
    { title: t.ongoingWorks, value: ongoingWorks, icon: Clock, color: 'from-[#FF9933] to-amber-500', trend: 'In progress', suffix: '' },
    { title: t.pendingWorks, value: pendingWorks, icon: AlertCircle, color: 'from-rose-500 to-rose-600', trend: 'Awaiting start', suffix: '' },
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
    { name: t.janSuvidha, amount: Number(jsTotal.toFixed(2)), expense: Number((jsTotal * 0.7).toFixed(2)) },
    { name: t.nagariSuvidha, amount: Number(nsTotal.toFixed(2)), expense: Number((nsTotal * 0.5).toFixed(2)) },
    { name: t.thakareYojana, amount: Number(tyTotal.toFixed(2)), expense: Number((tyTotal * 0.8).toFixed(2)) },
  ];

  const redFlagWorks = allWorks.filter(w => w.status === 'Ongoing' && (w.year === '2022-23' || w.year === '2021-22')).slice(0, 4);

  const [aiInsights, setAiInsights] = React.useState<string | null>(null);
  const [loadingInsights, setLoadingInsights] = React.useState(false);

  const fetchInsights = async () => {
    setLoadingInsights(true);
    const summaryData = {
      totalGPs,
      totalWorks,
      totalBudget,
      completedWorks,
      ongoingWorks,
      pendingWorks,
      schemes: barData,
      delayedWorks: redFlagWorks.length
    };
    const insights = await generateDashboardInsights(summaryData);
    setAiInsights(insights);
    setLoadingInsights(false);
  };

  React.useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-0 -m-8"
    >
      {/* Top Hero Section - Split Layout (Recipe 11) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px] border-b border-slate-200">
        <div className="p-12 flex flex-col justify-center bg-white border-r border-slate-200">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full">
              <ShieldCheck className="h-3 w-3 text-[#FF9933]" />
              System Active
            </div>
            <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-[0.85] text-slate-900">
              ERP<br />
              <span className="text-[#FF9933]">CONNECT.</span>
            </h1>
            <p className="text-lg text-slate-500 font-medium max-w-md leading-relaxed">
              Rahuri Taluka Administrative Command Center. Real-time oversight of development schemes and financial transparency.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/schemes/jan-suvidha" className="h-14 w-14 rounded-full border border-slate-900 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group">
                <ArrowUpRight className="h-6 w-6 group-hover:rotate-45 transition-transform" />
              </Link>
              <div className="flex flex-col justify-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quick Access</span>
                <span className="text-sm font-bold text-slate-900 underline underline-offset-4">View All Schemes</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="bg-slate-50 p-12 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="h-full w-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>
          
          <div className="relative z-10 grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Allocation</p>
              <h3 className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                ₹{(totalBudget / 10000000).toFixed(2)}<span className="text-xl ml-1">Cr</span>
              </h3>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Works</p>
              <h3 className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                {totalWorks}
              </h3>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GP Coverage</p>
              <h3 className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                100%
              </h3>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Health</p>
              <h3 className="text-5xl font-black text-emerald-500 font-mono tracking-tighter flex items-center gap-2">
                LIVE
                <div className="h-3 w-3 bg-emerald-500 rounded-full animate-pulse" />
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Data Grid (Recipe 1) */}
      <section className="grid grid-cols-1 lg:grid-cols-3">
        {/* Left: Financial Overview */}
        <div className="lg:col-span-2 p-12 border-r border-slate-200 bg-white">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Financial Matrix</h2>
              <p className="font-serif italic text-sm text-slate-500 mt-1">Budget vs Expenditure across primary schemes</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-slate-900" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Budget</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-[#FF9933]" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expense</span>
              </div>
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900, textTransform: 'uppercase' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '0', border: '1px solid #000', boxShadow: '10px 10px 0px #000' }}
                />
                <Bar dataKey="amount" fill="#0f172a" barSize={60} />
                <Bar dataKey="expense" fill="#FF9933" barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Status & Alerts */}
        <div className="bg-slate-50 flex flex-col divide-y divide-slate-200">
          {/* Status Pie */}
          <div className="p-12 flex-1">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Work Status Distribution</h3>
            <div className="h-[200px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="#f8fafc"
                    strokeWidth={4}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-slate-900 font-mono">{totalWorks}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 mt-8">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-200 last:border-0">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2" style={{ backgroundColor: COLORS[idx] }} />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-slate-900 font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Red Flag Alerts */}
          <div className="p-12 bg-white">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Critical Alerts</h3>
              <AlertCircle className="h-4 w-4 text-rose-500" />
            </div>
            <div className="space-y-6">
              {redFlagWorks.map((work, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-black text-slate-900 uppercase tracking-tight group-hover:text-[#FF9933] transition-colors">{work.workName}</p>
                    <span className="text-[10px] font-black text-rose-500 font-mono">DELAYED</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{work.gpName}</p>
                    <p className="text-[10px] font-black text-slate-900 font-mono">₹{(work.approvedAmount / 100000).toFixed(1)}L</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Intelligence Section (Recipe 3) */}
      <section className="border-t border-slate-200 bg-slate-900 text-white p-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-[#FF9933] rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tight">System Intelligence</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">AI-Powered Administrative Insights</p>
            </div>
          </div>
          <button 
            onClick={fetchInsights}
            disabled={loadingInsights}
            className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loadingInsights ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {loadingInsights ? (
              <div className="space-y-4">
                <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse" />
              </div>
            ) : (
              <div className="prose prose-invert max-w-none">
                <div className="text-slate-300 font-medium leading-relaxed whitespace-pre-line">
                  {aiInsights || "Generating system analysis..."}
                </div>
              </div>
            )}
          </div>
          
          <div className="hidden lg:block relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933]/20 to-transparent rounded-3xl blur-3xl" />
            <div className="relative border border-white/10 rounded-3xl p-8 bg-white/5 backdrop-blur-sm">
              <p className="text-[10px] font-black text-[#FF9933] uppercase tracking-[0.3em] mb-4">Strategic Recommendation</p>
              <p className="text-lg font-bold leading-snug">
                "Prioritize completion of 2022-23 ongoing works in Brahmani and Rahuri to optimize budget utilization for the upcoming fiscal year."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Actions - Brutalist Style */}
      <section className="grid grid-cols-1 md:grid-cols-4 border-t border-slate-200">
        {[
          { label: 'Jan Suvidha', path: '/schemes/jan-suvidha', icon: Plus },
          { label: 'Reports', path: '/reports', icon: BarChart3 },
          { label: 'GP Directory', path: '/gps', icon: Building2 },
          { label: 'System Logs', path: '/audit-logs', icon: History },
        ].map((action, i) => (
          <Link 
            key={i} 
            to={action.path}
            className="p-12 border-r last:border-r-0 border-slate-200 bg-white hover:bg-slate-900 hover:text-white transition-all group relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col gap-4">
              <action.icon className="h-6 w-6 text-[#FF9933]" />
              <span className="text-sm font-black uppercase tracking-[0.2em]">{action.label}</span>
            </div>
            <ArrowUpRight className="absolute bottom-8 right-8 h-8 w-8 opacity-0 group-hover:opacity-20 transition-all group-hover:translate-x-2 group-hover:-translate-y-2" />
          </Link>
        ))}
      </section>
    </motion.div>
  );
}
