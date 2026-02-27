import React, { useState } from 'react';
import SchemeTable from './SchemeTable';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';

export default function JanSuvidha() {
  const { language, janSuvidhaWorks, addWork, updateWork, deleteWork, gps } = useAppStore();
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWork, setEditingWork] = useState<any>(null);
  const [formData, setFormData] = useState({
    gpName: '',
    workName: '',
    year: '2023-24',
    approvedAmount: '',
    status: 'Ongoing',
    remarks: ''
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

  const filteredData = activeTab === 'All' 
    ? janSuvidhaWorks 
    : janSuvidhaWorks.filter(work => work.year === activeTab);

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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.janSuvidha}</h1>
      </div>

      {/* Year Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {['All', '2022-23', '2023-24'].map(year => (
          <button
            key={year}
            onClick={() => setActiveTab(year)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === year 
                ? 'bg-white text-[#0b3d91] border-t border-l border-r border-slate-200 -mb-[9px] z-10' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            {year === 'All' ? 'सर्व वर्षे (All Years)' : year}
          </button>
        ))}
      </div>

      <SchemeTable 
        title={`${t.janSuvidha} - ${activeTab}`} 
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
                <select required value={formData.gpName} onChange={e => setFormData({...formData, gpName: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none">
                  <option value="">Select GP</option>
                  {gps.map(gp => <option key={gp} value={gp}>{gp}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Work Name</label>
                <input required type="text" value={formData.workName} onChange={e => setFormData({...formData, workName: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Year</label>
                  <select required value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none">
                    <option value="2022-23">2022-23</option>
                    <option value="2023-24">2023-24</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
                  <input required type="number" value={formData.approvedAmount} onChange={e => setFormData({...formData, approvedAmount: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none">
                    <option value="Pending">Pending</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Remarks</label>
                  <input type="text" value={formData.remarks} onChange={e => setFormData({...formData, remarks: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#0b3d91] text-white rounded-lg hover:bg-blue-800 transition-colors">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
