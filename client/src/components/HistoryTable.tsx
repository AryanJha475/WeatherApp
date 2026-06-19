import React, { useState } from 'react';
import type { WeatherRecord } from '../types/weather';
import { FaEdit, FaTrash, FaCheck, FaTimes, FaSpinner } from 'react-icons/fa';

interface HistoryTableProps {
  records: WeatherRecord[];
  onDelete: (id: number) => Promise<void>;
  onUpdate: (id: number, data: any) => Promise<void>;
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ records, onDelete, onUpdate }) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ location: '', dateFrom: '', dateTo: '' });
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const handleEditClick = (record: WeatherRecord) => {
    setEditingId(record.id);
    setEditForm({
      location: record.location,
      dateFrom: new Date(record.dateFrom).toISOString().split('T')[0],
      dateTo: new Date(record.dateTo).toISOString().split('T')[0],
    });
  };

  const handleSave = async (id: number) => {
    setLoadingId(id);
    await onUpdate(id, editForm);
    setEditingId(null);
    setLoadingId(null);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setLoadingId(id);
      await onDelete(id);
      setLoadingId(null);
    }
  };

  return (
    <div className="w-full bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-700/50 mt-8 overflow-hidden">
      <h3 className="text-xl font-bold text-white mb-6">Saved Weather History</h3>
      
      {records.length === 0 ? (
        <div className="text-center py-8 text-slate-400">
          No records found in the database.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="text-xs text-slate-400 uppercase bg-slate-900/50 rounded-t-lg">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">ID</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-4 py-3">Temp</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 rounded-tr-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-400">#{record.id}</td>
                  
                  <td className="px-4 py-3 font-medium text-white">
                    {editingId === record.id ? (
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                        className="bg-slate-900 border border-slate-600 rounded px-2 py-1 w-32 focus:outline-none focus:border-blue-500"
                      />
                    ) : (
                      `${record.location}, ${record.country}`
                    )}
                  </td>
                  
                  <td className="px-4 py-3">
                    {editingId === record.id ? (
                      <div className="flex flex-col gap-1">
                        <input
                          type="date"
                          value={editForm.dateFrom}
                          onChange={(e) => setEditForm({ ...editForm, dateFrom: e.target.value })}
                          className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs"
                        />
                        <input
                          type="date"
                          value={editForm.dateTo}
                          onChange={(e) => setEditForm({ ...editForm, dateTo: e.target.value })}
                          className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-xs"
                        />
                      </div>
                    ) : (
                      <span className="text-xs whitespace-nowrap">
                        {new Date(record.dateFrom).toLocaleDateString()} - <br/>
                        {new Date(record.dateTo).toLocaleDateString()}
                      </span>
                    )}
                  </td>
                  
                  <td className="px-4 py-3">
                    {Math.round(record.temperature)}°C
                  </td>
                  
                  <td className="px-4 py-3 capitalize">
                    {record.description}
                  </td>
                  
                  <td className="px-4 py-3">
                    {loadingId === record.id ? (
                      <FaSpinner className="animate-spin text-blue-500 mx-auto" />
                    ) : editingId === record.id ? (
                      <div className="flex gap-2">
                        <button onClick={() => handleSave(record.id)} className="p-2 bg-green-600/20 text-green-500 rounded hover:bg-green-600/40 transition-colors">
                          <FaCheck />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-2 bg-slate-600/20 text-slate-400 rounded hover:bg-slate-600/40 transition-colors">
                          <FaTimes />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={() => handleEditClick(record)} className="p-2 bg-blue-600/20 text-blue-500 rounded hover:bg-blue-600/40 transition-colors">
                          <FaEdit />
                        </button>
                        <button onClick={() => handleDelete(record.id)} className="p-2 bg-red-600/20 text-red-500 rounded hover:bg-red-600/40 transition-colors">
                          <FaTrash />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
