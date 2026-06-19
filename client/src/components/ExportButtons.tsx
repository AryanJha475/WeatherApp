import React, { useState } from 'react';
import { exportData } from '../services/api';
import { FaFileDownload, FaFileCsv, FaFileCode, FaFilePdf, FaFileAlt, FaSpinner } from 'react-icons/fa';

interface ExportButtonsProps {
  disabled: boolean;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({ disabled }) => {
  const [loadingFormat, setLoadingFormat] = useState<string | null>(null);

  const handleExport = async (format: string) => {
    setLoadingFormat(format);
    await exportData(format);
    setLoadingFormat(null);
  };

  const buttons = [
    { format: 'json', icon: <FaFileCode />, label: 'JSON', color: 'text-yellow-400', hover: 'hover:border-yellow-400/50 hover:bg-yellow-400/10' },
    { format: 'csv', icon: <FaFileCsv />, label: 'CSV', color: 'text-green-400', hover: 'hover:border-green-400/50 hover:bg-green-400/10' },
    { format: 'xml', icon: <FaFileCode />, label: 'XML', color: 'text-orange-400', hover: 'hover:border-orange-400/50 hover:bg-orange-400/10' },
    { format: 'markdown', icon: <FaFileAlt />, label: 'Markdown', color: 'text-blue-400', hover: 'hover:border-blue-400/50 hover:bg-blue-400/10' },
    { format: 'pdf', icon: <FaFilePdf />, label: 'PDF', color: 'text-red-400', hover: 'hover:border-red-400/50 hover:bg-red-400/10' },
  ];

  return (
    <div className="w-full bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-700/50 mt-6 flex flex-col items-center sm:items-start">
      <div className="flex items-center gap-3 mb-6">
        <FaFileDownload className="text-purple-500 text-2xl" />
        <h3 className="text-xl font-bold text-white">Export Data</h3>
      </div>
      
      <div className="flex flex-wrap justify-center sm:justify-start gap-3 w-full">
        {buttons.map((btn) => (
          <button
            key={btn.format}
            onClick={() => handleExport(btn.format)}
            disabled={disabled || loadingFormat !== null}
            className={`flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg shadow-sm font-medium transition-all
              ${disabled ? 'opacity-50 cursor-not-allowed' : `cursor-pointer ${btn.hover}`}
            `}
          >
            {loadingFormat === btn.format ? (
              <FaSpinner className="animate-spin text-slate-400" />
            ) : (
              <span className={btn.color}>{btn.icon}</span>
            )}
            <span className="text-slate-200">Export {btn.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
