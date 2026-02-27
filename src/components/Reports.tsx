import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { FileText, Download, Filter, BarChart3, PieChart, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Reports() {
  const { language, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks } = useAppStore();
  const t = translations[language];
  const [reportType, setReportType] = useState('gp-wise');
  
  const [selectedScheme, setSelectedScheme] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [generatedData, setGeneratedData] = useState<any[] | null>(null);

  React.useEffect(() => {
    handleGenerateReport();
  }, [reportType, selectedScheme, selectedYear, selectedStatus, janSuvidhaWorks, nagariSuvidhaWorks, thakareWorks]);

  const handleGenerateReport = () => {
    let data: any[] = [];
    
    if (selectedScheme === 'all' || selectedScheme === 'js') {
      data = [...data, ...janSuvidhaWorks.map(w => ({ ...w, scheme: 'Jan Suvidha' }))];
    }
    if (selectedScheme === 'all' || selectedScheme === 'ns') {
      data = [...data, ...nagariSuvidhaWorks.map(w => ({ ...w, scheme: 'Nagari Suvidha' }))];
    }
    if (selectedScheme === 'all' || selectedScheme === 'ty') {
      data = [...data, ...thakareWorks.map(w => ({ ...w, scheme: 'Thakare Yojana' }))];
    }

    if (selectedYear !== 'all') {
      data = data.filter(w => w.year === selectedYear || (!w.year && selectedYear === 'all'));
    }

    if (selectedStatus !== 'all') {
      data = data.filter(w => w.status.toLowerCase() === selectedStatus.toLowerCase());
    }

    // Sort data based on report type
    if (reportType === 'gp-wise') {
      data.sort((a, b) => a.gpName.localeCompare(b.gpName));
    } else if (reportType === 'scheme-wise') {
      data.sort((a, b) => a.scheme.localeCompare(b.scheme));
    } else if (reportType === 'year-wise') {
      data.sort((a, b) => (a.year || '').localeCompare(b.year || ''));
    } else if (reportType === 'fund-utilization') {
      data.sort((a, b) => (b.approvedAmount || 0) - (a.approvedAmount || 0));
    }

    setGeneratedData(data);
  };

  const exportToExcel = () => {
    if (!generatedData) return;
    const ws = XLSX.utils.json_to_sheet(generatedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, `Report_${new Date().getTime()}.xlsx`);
  };

  const exportToPDF = () => {
    if (!generatedData) return;
    const doc = new jsPDF();
    doc.text(`Generated Report`, 14, 15);
    
    const tableColumn = ["Scheme", "GP Name", "Work Name", "Year", "Status", "Amount"];
    const tableRows = generatedData.map(item => [
      item.scheme,
      item.gpName,
      item.workName,
      item.year || '-',
      item.status,
      item.approvedAmount ? `Rs. ${item.approvedAmount}` : '-'
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    doc.save(`Report_${new Date().getTime()}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.reports}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Report Types Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden col-span-1">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-bold text-slate-800">Report Types</h3>
          </div>
          <div className="p-2 space-y-1">
            <button 
              onClick={() => setReportType('gp-wise')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${reportType === 'gp-wise' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <FileText className="h-5 w-5" />
              Gram Panchayat Wise
            </button>
            <button 
              onClick={() => setReportType('scheme-wise')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${reportType === 'scheme-wise' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <BarChart3 className="h-5 w-5" />
              Scheme Wise
            </button>
            <button 
              onClick={() => setReportType('year-wise')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${reportType === 'year-wise' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <PieChart className="h-5 w-5" />
              Year Wise Summary
            </button>
            <button 
              onClick={() => setReportType('fund-utilization')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${reportType === 'fund-utilization' ? 'bg-blue-50 text-[#0b3d91] font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <FileText className="h-5 w-5" />
              Fund Utilization
            </button>
          </div>
        </div>

        {/* Report Configuration & Preview */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 col-span-1 lg:col-span-3 p-6">
          <div className="border-b border-slate-200 pb-4 mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800 capitalize">{reportType.replace('-', ' ')} Report</h3>
              <p className="text-sm text-slate-500 mt-1">Configure parameters and generate the report.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Select Scheme</label>
              <select value={selectedScheme} onChange={e => setSelectedScheme(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none bg-white text-sm">
                <option value="all">All Schemes</option>
                <option value="js">Jan Suvidha</option>
                <option value="ns">Nagari Suvidha</option>
                <option value="ty">Thakare Yojana</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Financial Year</label>
              <select value={selectedYear} onChange={e => setSelectedYear(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none bg-white text-sm">
                <option value="all">All Years</option>
                <option value="2023-24">2023-24</option>
                <option value="2022-23">2022-23</option>
                <option value="2021-22">2021-22</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Status</label>
              <select value={selectedStatus} onChange={e => setSelectedStatus(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#0b3d91] outline-none bg-white text-sm">
                <option value="all">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="ongoing">Ongoing</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 border-t border-slate-200 pt-6">
            <button onClick={exportToPDF} disabled={!generatedData || generatedData.length === 0} className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium shadow-sm disabled:opacity-50">
              <Download className="h-5 w-5" />
              {t.exportPDF}
            </button>
            <button onClick={exportToExcel} disabled={!generatedData || generatedData.length === 0} className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium shadow-sm disabled:opacity-50">
              <FileSpreadsheet className="h-5 w-5" />
              {t.exportExcel}
            </button>
          </div>

          {/* Preview Area */}
          {generatedData && generatedData.length > 0 ? (
            <div className="mt-8">
              <h4 className="font-bold text-slate-800 mb-4">Report Results ({generatedData.length} records found)</h4>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Scheme</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">GP Name</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Work Name</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Year</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Status</th>
                      <th className="px-4 py-3 text-sm font-semibold text-slate-700">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {generatedData.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-[#0b3d91] font-medium">{item.scheme}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{item.gpName}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{item.workName}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{item.year || '-'}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            item.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                            item.status === 'Ongoing' ? 'bg-amber-100 text-amber-800' :
                            'bg-rose-100 text-rose-800'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-700">{item.approvedAmount ? `₹ ${item.approvedAmount.toLocaleString('en-IN')}` : '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="mt-8 border-2 border-dashed border-slate-200 rounded-xl p-12 flex flex-col items-center justify-center text-center bg-slate-50">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                <FileText className="h-8 w-8 text-slate-400" />
              </div>
              <h4 className="font-semibold text-slate-700 mb-1">No Data Found</h4>
              <p className="text-sm text-slate-500">Try adjusting your filters to see results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
