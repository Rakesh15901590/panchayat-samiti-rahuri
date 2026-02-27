import React, { useState, useMemo } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Download, FileSpreadsheet, Plus, Filter, Search, Wallet, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Cashbook() {
  const { language, cashbookEntries, addCashbookEntry } = useAppStore();
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('Jan Suvidha');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    openingBalance: '',
    receivedAmount: '',
    expenseAmount: '',
    workDescription: ''
  });

  const filteredData = cashbookEntries.filter(entry => 
    entry.scheme === activeTab && 
    (entry.workDescription.toLowerCase().includes(searchTerm.toLowerCase()) || 
     entry.date.includes(searchTerm))
  );

  // Calculate live fund balance
  const { totalReceived, totalExpense, currentBalance } = useMemo(() => {
    const schemeData = cashbookEntries.filter(entry => entry.scheme === activeTab);
    
    // Sort by date to ensure chronological order
    const sortedData = [...schemeData].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const received = sortedData.reduce((acc, curr) => acc + curr.receivedAmount, 0);
    const expense = sortedData.reduce((acc, curr) => acc + curr.expenseAmount, 0);
    
    // The current balance is the closing balance of the latest entry
    // If no entries exist, it's 0
    const balance = sortedData.length > 0 ? sortedData[sortedData.length - 1].closingBalance : 0;

    return { totalReceived: received, totalExpense: expense, currentBalance: balance };
  }, [activeTab, cashbookEntries]);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const openingBalance = Number(formData.openingBalance);
    const receivedAmount = Number(formData.receivedAmount);
    const expenseAmount = Number(formData.expenseAmount);
    const closingBalance = openingBalance + receivedAmount - expenseAmount;

    addCashbookEntry({
      id: `CB-${Date.now()}`,
      scheme: activeTab,
      date: formData.date,
      openingBalance,
      receivedAmount,
      expenseAmount,
      workDescription: formData.workDescription,
      closingBalance
    });
    setIsModalOpen(false);
    setFormData({ date: '', openingBalance: '', receivedAmount: '', expenseAmount: '', workDescription: '' });
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Cashbook");
    XLSX.writeFile(wb, `${activeTab}_Cashbook.xlsx`);
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text(`${activeTab} Cashbook`, 14, 15);
    
    const tableColumn = [t.date, t.openingBalance, t.receivedAmount, t.expenseAmount, t.workDescription, t.closingBalance];
    const tableRows = filteredData.map(item => [
      item.date, 
      item.openingBalance, 
      item.receivedAmount, 
      item.expenseAmount, 
      item.workDescription, 
      item.closingBalance
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    doc.save(`${activeTab}_Cashbook.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.cashbook}</h1>
      </div>

      {/* Live Fund Balance Tracking */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg text-[#0b3d91]">
            <Wallet className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Current Balance ({activeTab})</p>
            <h3 className="text-2xl font-bold text-[#0b3d91]">₹ {currentBalance.toLocaleString('en-IN')}</h3>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
            <ArrowDownRight className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Received</p>
            <h3 className="text-xl font-bold text-emerald-600">₹ {totalReceived.toLocaleString('en-IN')}</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex items-center gap-4">
          <div className="bg-rose-100 p-3 rounded-lg text-rose-600">
            <ArrowUpRight className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Expenses</p>
            <h3 className="text-xl font-bold text-rose-600">₹ {totalExpense.toLocaleString('en-IN')}</h3>
          </div>
        </div>
      </div>

      {/* Scheme Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {['Jan Suvidha', 'Nagari Suvidha', 'Thakare Yojana'].map(scheme => (
          <button
            key={scheme}
            onClick={() => setActiveTab(scheme)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === scheme 
                ? 'bg-white text-[#0b3d91] border-t border-l border-r border-slate-200 -mb-[9px] z-10' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            {scheme}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Controls */}
        <div className="p-6 border-b border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-xl font-bold text-slate-800">{activeTab} {t.cashbook}</h2>
            <div className="flex gap-2">
              <button onClick={exportToExcel} className="flex items-center gap-2 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-md hover:bg-emerald-100 transition-colors border border-emerald-200 text-sm font-medium">
                <FileSpreadsheet className="h-4 w-4" />
                <span className="hidden sm:inline">{t.exportExcel}</span>
              </button>
              <button onClick={exportToPDF} className="flex items-center gap-2 px-3 py-2 bg-rose-50 text-rose-700 rounded-md hover:bg-rose-100 transition-colors border border-rose-200 text-sm font-medium">
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">{t.exportPDF}</span>
              </button>
              <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-3 py-2 bg-[#0b3d91] text-white rounded-md hover:bg-blue-800 transition-colors text-sm font-medium">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Entry</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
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
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider">{t.date}</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider">{t.openingBalance}</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider text-emerald-600">{t.receivedAmount}</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider text-rose-600">{t.expenseAmount}</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider">{t.workDescription}</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider text-[#0b3d91]">{t.closingBalance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredData.length > 0 ? (
                filteredData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">{item.date}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">₹ {item.openingBalance.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-sm text-emerald-600 font-medium whitespace-nowrap">₹ {item.receivedAmount.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-sm text-rose-600 font-medium whitespace-nowrap">₹ {item.expenseAmount.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.workDescription}</td>
                    <td className="px-6 py-4 text-sm text-[#0b3d91] font-bold whitespace-nowrap">₹ {item.closingBalance.toLocaleString('en-IN')}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Entry Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Add Cashbook Entry ({activeTab})</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleAddEntry} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Work Description</label>
                <input required type="text" value={formData.workDescription} onChange={e => setFormData({...formData, workDescription: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Opening Balance</label>
                  <input required type="number" value={formData.openingBalance} onChange={e => setFormData({...formData, openingBalance: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Received Amount</label>
                  <input required type="number" value={formData.receivedAmount} onChange={e => setFormData({...formData, receivedAmount: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Expense Amount</label>
                <input required type="number" value={formData.expenseAmount} onChange={e => setFormData({...formData, expenseAmount: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none" />
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#0b3d91] text-white rounded-lg hover:bg-blue-800 transition-colors">Save Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
