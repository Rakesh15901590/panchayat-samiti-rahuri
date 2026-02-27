import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Users, Building2, Upload, Plus, Edit, Trash2 } from 'lucide-react';

export default function AdminPanel() {
  const { language } = useAppStore();
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('users');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isGPModalOpen, setIsGPModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.adminPanel}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden col-span-1">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-bold text-slate-800">Admin Controls</h3>
          </div>
          <div className="p-2 space-y-1">
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'users' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Users className="h-5 w-5" />
              Manage Users
            </button>
            <button 
              onClick={() => setActiveTab('gps')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'gps' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Building2 className="h-5 w-5" />
              Manage Gram Panchayats
            </button>
            <button 
              onClick={() => setActiveTab('import')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'import' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Upload className="h-5 w-5" />
              Bulk Import Data
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 col-span-1 md:col-span-2 p-6">
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-800">User Management</h3>
                <button onClick={() => setIsUserModalOpen(true)} className="flex items-center gap-2 px-3 py-2 bg-[#0b3d91] text-white rounded-md hover:bg-blue-800 transition-colors text-sm font-medium">
                  <Plus className="h-4 w-4" />
                  Add User
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Name</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Role</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Gram Panchayat</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-600">Ramesh Patil</td>
                      <td className="px-4 py-3 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">Taluka Admin</span></td>
                      <td className="px-4 py-3 text-sm text-slate-600">All</td>
                      <td className="px-4 py-3 text-sm text-right">
                        <button className="text-slate-400 hover:text-[#0b3d91] mr-2"><Edit className="h-4 w-4" /></button>
                        <button className="text-slate-400 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-600">Suresh Kumar</td>
                      <td className="px-4 py-3 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-xs font-medium">Gram Sevak</span></td>
                      <td className="px-4 py-3 text-sm text-slate-600">Vambori</td>
                      <td className="px-4 py-3 text-sm text-right">
                        <button className="text-slate-400 hover:text-[#0b3d91] mr-2"><Edit className="h-4 w-4" /></button>
                        <button className="text-slate-400 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'gps' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-800">Gram Panchayat Management</h3>
                <button onClick={() => setIsGPModalOpen(true)} className="flex items-center gap-2 px-3 py-2 bg-[#0b3d91] text-white rounded-md hover:bg-blue-800 transition-colors text-sm font-medium">
                  <Plus className="h-4 w-4" />
                  Add GP
                </button>
              </div>
              <p className="text-slate-600">List of Gram Panchayats will be displayed here.</p>
            </div>
          )}

          {activeTab === 'import' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <h3 className="text-lg font-bold text-slate-800">Bulk Import Data</h3>
                <p className="text-sm text-slate-500 mt-1">Upload Excel files to automatically import works and cashbook entries.</p>
              </div>
              
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="bg-blue-50 p-4 rounded-full mb-4">
                  <Upload className="h-8 w-8 text-[#0b3d91]" />
                </div>
                <h4 className="font-semibold text-slate-800 mb-1">Click to upload or drag and drop</h4>
                <p className="text-sm text-slate-500">Excel files only (.xlsx, .xls)</p>
                <button onClick={() => setIsUploadModalOpen(true)} className="mt-6 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md shadow-sm hover:bg-slate-50 font-medium text-sm">
                  Select File
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Add New User</h3>
              <button onClick={() => setIsUserModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none">
                  <option>Taluka Admin</option>
                  <option>Gram Sevak</option>
                  <option>Data Entry Operator</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button onClick={() => setIsUserModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button onClick={() => { alert('User added successfully!'); setIsUserModalOpen(false); }} className="px-4 py-2 bg-[#0b3d91] text-white rounded-lg hover:bg-blue-800 transition-colors">Save User</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isGPModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Add New Gram Panchayat</h3>
              <button onClick={() => setIsGPModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">GP Name</label>
                <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Population</label>
                <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button onClick={() => setIsGPModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button onClick={() => { alert('GP added successfully!'); setIsGPModalOpen(false); }} className="px-4 py-2 bg-[#0b3d91] text-white rounded-lg hover:bg-blue-800 transition-colors">Save GP</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Upload Data</h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-4 space-y-4 text-center">
              <div className="p-8 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50">
                <Upload className="h-10 w-10 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600 font-medium">Select an Excel file to upload</p>
                <input type="file" className="mt-4 text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button onClick={() => setIsUploadModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button onClick={() => { alert('Data imported successfully!'); setIsUploadModalOpen(false); }} className="px-4 py-2 bg-[#0b3d91] text-white rounded-lg hover:bg-blue-800 transition-colors">Upload</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
