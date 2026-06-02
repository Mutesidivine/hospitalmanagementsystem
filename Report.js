import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Reports() {
    const [appointments, setAppointments] = useState([]);
    const API_URL = 'http://localhost:5000/api';

    useEffect(() => {
        axios.get(`${API_URL}/appointments`)
            .then(res => setAppointments(res.data))
            .catch(err => console.error("Error fetching report data:", err));
    }, []);

    // Helper to render beautiful colored status badges
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Completed':
                return 'bg-emerald-100 text-emerald-800 border-emerald-200';
            case 'Cancelled':
                return 'bg-rose-100 text-rose-800 border-rose-200';
            default:
                return 'bg-amber-100 text-amber-800 border-amber-200';
        }
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto p-2">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-100 pb-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Master Analytical Reports</h2>
                    <p className="text-xs text-gray-400 mt-1">
                        View and monitor comprehensive real-time appointment insights.
                    </p>
                </div>
                <div className="mt-4 md:mt-0">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                        Total Records: {appointments.length}
                    </span>
                </div>
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse whitespace-nowrap">
                        <thead>
                            <tr className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                                <th className="p-4 pl-6">Patient Name</th>
                                <th className="p-4">Doctor Name</th>
                                <th className="p-4">Date & Time</th>
                                <th className="p-4">Diagnosis</th>
                                <th className="p-4">Treatment</th>
                                <th className="p-4 pr-6 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            {appointments.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center font-medium text-gray-400">
                                        No analytical records available.
                                    </td>
                                </tr>
                            ) : (
                                appointments.map(a => (
                                    <tr key={a.AppointmentID} className="hover:bg-slate-50/70 transition-colors">
                                        <td className="p-4 pl-6 font-semibold text-gray-900">{a.PatientName}</td>
                                        <td className="p-4 text-gray-700 font-medium">{a.DoctorName}</td>
                                        <td className="p-4 text-gray-500">
                                            {new Date(a.AppointmentDate).toLocaleString(undefined, {
                                                dateStyle: 'medium',
                                                timeStyle: 'short'
                                            })}
                                        </td>
                                        <td className="p-4 max-w-xs truncate text-gray-600" title={a.Diagnosis}>
                                            {a.Diagnosis || <span className="text-gray-300 italic">N/A</span>}
                                        </td>
                                        <td className="p-4 max-w-xs truncate text-gray-600" title={a.Treatment}>
                                            {a.Treatment || <span className="text-gray-300 italic">N/A</span>}
                                        </td>
                                        <td className="p-4 pr-6 text-center">
                                            <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full border ${getStatusBadge(a.Status)}`}>
                                                {a.Status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}