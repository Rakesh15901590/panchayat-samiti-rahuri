import React, { useState } from 'react';
import SchemeTable from './SchemeTable';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  IndianRupee,
  FileText,
  Calendar
} from 'lucide-react';

export default function JanSuvidha() {
  const { language, janSuvidhaWorks, addWork, updateWork, deleteWork, gps } = useAppStore();
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('All');
  
  const filteredData = activeTab === 'All' 
    ? janSuvidhaWorks 
    : janSuvidhaWorks.filter(work => work.year === activeTab);

  const totalBudget = filteredData.reduce((acc, w) => acc + (w.approvedAmount || 0), 0);
  const completedCount = filteredData.filter(w => w.status === 'Completed').length;
  const ongoingCount = filteredData.filter(w => w.status === 'Ongoing').length;
  const pendingCount = filteredData.filter(w => w.status === 'Pending').length;
  const completionRate = filteredData.length > 0 ? Math.round((completedCount / filteredData.length) * 100) : 0;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWork, setEditingWork] = useState<any>(null);
  const [formData, setFormData] = useState({
    gpName: '',
    workName: '',
    year: '2023-24',
    approvedAmount: '',
    status: 'Ongoing',
    remarks: '',
    latitude: '',
    longitude: '',
    photos: { before: null, during: null, after: null },
    documents: { tender: null, workOrder: null, bill: null }
  });

  const columns = [
    { key: 'id', label: t.srNo },
    { key: 'gpName', label: t.gpName },
    { key: 'workName', label: t.workName },
    { key: 'year', label: t.year },
    { key: 'approvedAmount', label: t.approvedAmount, type: 'currency' as const },
    { key: 'status', label: t.status, type: 'status' as const },
    { key: 'remarks', label: t.remarks },
  ];

  const filters = [
    { key: 'gpName', label: t.gpName, options: gps },
    { key: 'status', label: t.status, options: ['Completed', 'Ongoing', 'Pending'] },
  ];

  const handleAdd = () => {
    setEditingWork(null);
    setFormData({ gpName: '', workName: '', year: '2023-24', approvedAmount: '', status: 'Ongoing', remarks: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingWork(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleDelete = (item: any) => {
    if (window.confirm('Are you sure you want to delete this work?')) {
      deleteWork('Jan Suvidha', item.id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const workData = {
      ...formData,
      approvedAmount: Number(formData.approvedAmount)
    };

    if (editingWork) {
      updateWork('Jan Suvidha', editingWork.id, workData);
    } else {
      addWork('Jan Suvidha', { ...workData, id: `JS-${Date.now()}` });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t.janSuvidha}</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Management and tracking of Jan Suvidha projects</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          {['All', '2022-23', '2023-24'].map(year => (
            <button
              key={year}
              onClick={() => setActiveTab(year)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all duration-300 ${
                activeTab === year 
                  ? 'bg-[#FF9933] text-white shadow-lg shadow-orange-900/20' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {year === 'All' ? 'सर्व (All)' : year}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 w-12 bg-orange-50 rounded-2xl flex items-center justify-center text-[#FF9933]">
              <IndianRupee className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Budget</p>
              <p className="text-xl font-black text-slate-900">₹{(totalBudget / 100000).toFixed(1)}L</p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#FF9933] rounded-full" style={{ width: '100%' }} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 w-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completed</p>
              <p className="text-xl font-black text-slate-900">{completedCount} <span className="text-xs text-slate-400 font-bold">/ {filteredData.length}</span></p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${completionRate}%` }} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 w-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ongoing</p>
              <p className="text-xl font-black text-slate-900">{ongoingCount}</p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(ongoingCount / filteredData.length) * 100}%` }} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-12 w-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending</p>
              <p className="text-xl font-black text-slate-900">{pendingCount}</p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-rose-500 rounded-full" style={{ width: `${(pendingCount / filteredData.length) * 100}%` }} />
          </div>
        </motion.div>
      </div>

      <SchemeTable 
        title={`${t.janSuvidha} - ${activeTab}`} 
        schemeKey="Jan Suvidha"
        data={filteredData} 
        columns={columns} 
        filters={filters} 
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">{editingWork ? 'Edit Work' : 'Add New Work'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Gram Panchayat</label>
                <select required value={formData.gpName} onChange={e => setFormData({...formData, gpName: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none">
                  <option value="">Select GP</option>
                  {gps.map(gp => <option key={gp} value={gp}>{gp}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Work Name</label>
                <input required type="text" value={formData.workName} onChange={e => setFormData({...formData, workName: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Year</label>
                  <select required value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none">
                    <option value="2022-23">2022-23</option>
                    <option value="2023-24">2023-24</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
                  <input required type="number" value={formData.approvedAmount} onChange={e => setFormData({...formData, approvedAmount: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none">
                    <option value="Pending">Pending</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Remarks</label>
                  <input type="text" value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none" />
                </div>
              </div>

              {/* Geo-tagging */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{t.latitude}</label>
                  <input type="text" value={formData.latitude} onChange={e => setFormData({...formData, latitude: e.target.value})} placeholder="19.1234" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{t.longitude}</label>
                  <input type="text" value={formData.longitude} onChange={e => setFormData({...formData, longitude: e.target.value})} placeholder="74.5678" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#FF9933] outline-none text-sm" />
                </div>
              </div>

              {/* Photos */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <label className="block text-sm font-medium text-slate-700">{t.photoDocumentation}</label>
                <div className="grid grid-cols-3 gap-2">
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-2 text-center hover:bg-slate-50 cursor-pointer">
                    <p className="text-[10px] text-slate-500">{t.beforePhoto}</p>
                  </div>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-2 text-center hover:bg-slate-50 cursor-pointer">
                    <p className="text-[10px] text-slate-500">{t.duringPhoto}</p>
                  </div>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-2 text-center hover:bg-slate-50 cursor-pointer">
                    <p className="text-[10px] text-slate-500">{t.afterPhoto}</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <label className="block text-sm font-medium text-slate-700">{t.documentManagement}</label>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center hover:bg-slate-100 cursor-pointer">
                    <p className="text-[10px] text-slate-600 font-medium">{t.tenderDoc}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center hover:bg-slate-100 cursor-pointer">
                    <p className="text-[10px] text-slate-600 font-medium">{t.workOrderDoc}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center hover:bg-slate-100 cursor-pointer">
                    <p className="text-[10px] text-slate-600 font-medium">{t.billDoc}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#FF9933] text-white rounded-lg hover:bg-orange-600 transition-colors">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
