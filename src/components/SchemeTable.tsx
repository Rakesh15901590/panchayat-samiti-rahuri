import React, { useState, useRef } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { 
  Search, 
  Filter, 
  Download, 
  FileSpreadsheet, 
  Plus, 
  Upload,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  MoreVertical,
  Edit2,
  Trash2,
  FileText,
  DownloadCloud,
  Sparkles,
  Loader2
} from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { analyzeWorkDetails } from '../services/geminiService';

interface SchemeTableProps {
  title: string;
  schemeKey: string;
  data: any[];
  columns: { key: string; label: string; type?: 'status' | 'currency' | 'progress' | 'date' }[];
  filters?: { key: string; label: string; options: string[] }[];
  onAdd?: () => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}

export default function SchemeTable({ title, schemeKey, data, columns, filters, onAdd, onEdit, onDelete }: SchemeTableProps) {
  const { language, bulkAddWorks, user } = useAppStore();
  const t = translations[language];
  const isAdmin = user?.role === 'admin';
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<{ id: string, text: string } | null>(null);

  const handleAnalyze = async (item: any) => {
    const id = item.id || item.workName;
    setAnalyzingId(id);
    const result = await analyzeWorkDetails(item);
    setAnalysisResult({ id, text: result || '' });
    setAnalyzingId(null);
  };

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

  const downloadTemplate = () => {
    const template = [
      {
        gpName: 'Sample GP',
        workName: 'Sample Work Description',
        approvedAmount: 500000,
        year: '2023-24',
        status: 'Ongoing',
        completionPercentage: 0,
        expectedCompletionDate: '2024-12-31'
      }
    ];
    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, `${title}_Template.xlsx`);
  };

  const handleImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const bstr = event.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const importedData = XLSX.utils.sheet_to_json(ws);
        
        if (importedData.length > 0) {
          bulkAddWorks(schemeKey, importedData);
          alert(t.importSuccess);
        }
      } catch (error) {
        console.error('Import error:', error);
        alert(t.importError);
      }
    };
    reader.readAsBinaryString(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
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
              className="bg-[#FF9933] h-2.5 rounded-full transition-all duration-1000" 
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
    <div className="glass-card rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/5">
      {/* Header & Controls */}
      <div className="p-8 border-b border-slate-100 bg-white/50 backdrop-blur-md">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9933] animate-pulse" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Records: {filteredData.length}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none lg:w-72 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#FF9933] transition-colors" />
              <input
                type="text"
                placeholder={t.search}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 bg-white border-2 border-slate-100 rounded-2xl text-sm focus:border-[#FF9933]/20 focus:ring-4 focus:ring-[#FF9933]/5 outline-none transition-all shadow-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              {isAdmin && (
                <>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-700 rounded-2xl text-xs font-bold hover:bg-emerald-100 border border-emerald-100 transition-all shadow-sm"
                  >
                    <Upload className="h-4 w-4" />
                    <span className="hidden sm:inline">{t.importExcel}</span>
                  </button>
                  <input type="file" ref={fileInputRef} className="hidden" accept=".xlsx, .xls" onChange={handleImportExcel} />
                  
                  <button 
                    onClick={downloadTemplate}
                    className="p-2.5 bg-slate-50 text-slate-600 rounded-2xl hover:bg-slate-100 border border-slate-200 transition-all shadow-sm"
                    title={t.downloadTemplate}
                  >
                    <FileSpreadsheet className="h-4 w-4" />
                  </button>
                </>
              )}
              
              <button 
                onClick={exportToPDF}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#0b3d91] text-white rounded-2xl text-xs font-bold hover:bg-blue-800 shadow-lg shadow-blue-900/20 transition-all"
              >
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">{t.exportPDF}</span>
              </button>

              <button 
                onClick={onAdd}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#FF9933] text-white rounded-2xl text-xs font-bold hover:bg-orange-600 shadow-lg shadow-orange-900/20 transition-all"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">{t.addWork}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        {filters && filters.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">
              <Filter className="h-3 w-3" />
              Filter By:
            </div>
            {filters.map((filter) => (
              <select
                key={filter.key}
                value={activeFilters[filter.key] || ''}
                onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                className="bg-white border-2 border-slate-100 rounded-xl px-4 py-2 text-xs font-bold text-slate-600 outline-none focus:border-[#0b3d91]/20 transition-all shadow-sm"
              >
                <option value="">{filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ))}
            {(Object.keys(activeFilters).length > 0 || searchTerm) && (
              <button 
                onClick={() => { setActiveFilters({}); setSearchTerm(''); }}
                className="text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors px-4"
              >
                Reset All
              </button>
            )}
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              {columns.map((col, idx) => (
                <th key={idx} className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 cursor-pointer hover:text-[#FF9933] transition-colors">
                  <div className="flex items-center gap-2">
                    {col.label}
                    <ArrowUpDown className="h-3 w-3 opacity-30" />
                  </div>
                </th>
              ))}
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredData.length > 0 ? (
              filteredData.map((item, idx) => (
                <React.Fragment key={idx}>
                  <tr className="hover:bg-blue-50/30 transition-all group">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-8 py-5">
                      {renderCell(item, col)}
                    </td>
                  ))}
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button 
                        onClick={() => handleAnalyze(item)} 
                        disabled={analyzingId === (item.id || item.workName)}
                        className="p-2 text-slate-400 hover:text-[#FF9933] hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100"
                        title="AI Analysis"
                      >
                        {analyzingId === (item.id || item.workName) ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles className="h-4 w-4" />
                        )}
                      </button>
                      <button 
                        onClick={() => onEdit && onEdit(item)} 
                        className="p-2 text-slate-400 hover:text-[#0b3d91] hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      {isAdmin && (
                        <button 
                          onClick={() => onDelete && onDelete(item)} 
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
                {analysisResult?.id === (item.id || item.workName) && (
                  <tr className="bg-orange-50/30">
                    <td colSpan={columns.length + 1} className="px-8 py-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="h-4 w-4 text-[#FF9933] mt-1 shrink-0" />
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-[#FF9933] uppercase tracking-widest">AI Analysis</p>
                          <p className="text-xs font-bold text-slate-700 leading-relaxed">{analysisResult.text}</p>
                          <button 
                            onClick={() => setAnalysisResult(null)}
                            className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600"
                          >
                            Close Analysis
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          ) : (
              <tr>
                <td colSpan={columns.length + 1} className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <Search className="h-8 w-8 text-slate-200" />
                    </div>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No records found</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Showing 1 to {filteredData.length} of {filteredData.length} entries
        </p>
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-2xl border-2 border-slate-100 bg-white text-slate-400 disabled:opacity-50 hover:bg-slate-50 transition-all" disabled>
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 rounded-2xl text-xs font-black bg-[#FF9933] text-white shadow-lg shadow-orange-900/20">1</button>
          </div>
          <button className="p-2.5 rounded-2xl border-2 border-slate-100 bg-white text-slate-400 disabled:opacity-50 hover:bg-slate-50 transition-all" disabled>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
