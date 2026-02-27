import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Search, Filter, Download, FileSpreadsheet, Plus } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface SchemeTableProps {
  title: string;
  data: any[];
  columns: { key: string; label: string; type?: 'status' | 'currency' | 'progress' | 'date' }[];
  filters?: { key: string; label: string; options: string[] }[];
  onAdd?: () => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}

export default function SchemeTable({ title, data, columns, filters, onAdd, onEdit, onDelete }: SchemeTableProps) {
  const { language } = useAppStore();
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  const handleFilterChange = (key: string, value: string) => {
    setActiveFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredData = data.filter(item => {
    const matchesSearch = Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const matchesFilters = Object.entries(activeFilters).every(([key, value]) => {
      if (!value) return true;
      return String(item[key]) === value;
    });

    return matchesSearch && matchesFilters;
  });

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, `${title}.xlsx`);
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text(title, 14, 15);
    
    const tableColumn = columns.map(col => col.label);
    const tableRows = filteredData.map(item => columns.map(col => item[col.key]));

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    doc.save(`${title}.pdf`);
  };

  const renderCell = (item: any, col: any) => {
    const value = item[col.key];
    
    if (col.type === 'status') {
      const colors = {
        'Completed': 'bg-emerald-100 text-emerald-800',
        'Ongoing': 'bg-amber-100 text-amber-800',
        'Pending': 'bg-rose-100 text-rose-800',
        'पूर्ण': 'bg-emerald-100 text-emerald-800',
        'प्रगतीपथावर': 'bg-amber-100 text-amber-800',
        'प्रलंबित': 'bg-rose-100 text-rose-800',
      };
      const colorClass = colors[value as keyof typeof colors] || 'bg-slate-100 text-slate-800';
      return (
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {value}
        </span>
      );
    }
    
    if (col.type === 'currency') {
      return `₹ ${Number(value).toLocaleString('en-IN')}`;
    }

    if (col.type === 'progress') {
      return (
        <div className="flex items-center gap-2">
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div 
              className="bg-[#0b3d91] h-2.5 rounded-full" 
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-xs font-medium text-slate-600">{value}%</span>
        </div>
      );
    }

    return value;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header & Controls */}
      <div className="p-6 border-b border-slate-200 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <div className="flex gap-2">
            <button onClick={exportToExcel} className="flex items-center gap-2 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-md hover:bg-emerald-100 transition-colors border border-emerald-200 text-sm font-medium">
              <FileSpreadsheet className="h-4 w-4" />
              <span className="hidden sm:inline">{t.exportExcel}</span>
            </button>
            <button onClick={exportToPDF} className="flex items-center gap-2 px-3 py-2 bg-rose-50 text-rose-700 rounded-md hover:bg-rose-100 transition-colors border border-rose-200 text-sm font-medium">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{t.exportPDF}</span>
            </button>
            <button onClick={onAdd} className="flex items-center gap-2 px-3 py-2 bg-[#0b3d91] text-white rounded-md hover:bg-blue-800 transition-colors text-sm font-medium">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">{t.addWork}</span>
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
          
          {filters?.map((filter, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                className="border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none bg-white text-sm"
                onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                value={activeFilters[filter.key] || ''}
              >
                <option value="">{filter.label}</option>
                {filter.options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {columns.map((col, idx) => (
                <th key={idx} className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider">
                  {col.label}
                </th>
              ))}
              <th className="px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredData.length > 0 ? (
              filteredData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                      {renderCell(item, col)}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-sm text-right whitespace-nowrap">
                    <button onClick={() => onEdit && onEdit(item)} className="text-[#0b3d91] hover:text-blue-800 font-medium mr-3">{t.edit}</button>
                    <button onClick={() => onDelete && onDelete(item)} className="text-rose-600 hover:text-rose-800 font-medium">{t.delete}</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-8 text-center text-slate-500">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination (Dummy) */}
      <div className="p-4 border-t border-slate-200 flex items-center justify-between bg-slate-50">
        <span className="text-sm text-slate-600">
          Showing 1 to {filteredData.length} of {filteredData.length} entries
        </span>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-slate-300 rounded-md bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
          <button className="px-3 py-1 border border-[#0b3d91] rounded-md bg-[#0b3d91] text-white">1</button>
          <button className="px-3 py-1 border border-slate-300 rounded-md bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
        </div>
      </div>
    </div>
  );
}
