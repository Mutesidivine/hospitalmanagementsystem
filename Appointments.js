import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [form, setForm] = useState({ PatientID: '', DoctorCode: '', AppointmentDate: '', Diagnosis: '', Treatment: '', Status: 'Pending' });
    const [editingId, setEditingId] = useState(null);
    const [msg, setMsg] = useState('');
    const API_URL = 'http://localhost:5000/api';

    const loadData = async () => {
        try {
            const a = await axios.get(`${API_URL}/appointments`);
            const p = await axios.get(`${API_URL}/patients`);
            const d = await axios.get(`${API_URL}/doctors`);
            setAppointments(a.data);
            setPatients(p.data);
            setDoctors(d.data);
        } catch (error) {
            console.error("Error loading data:", error);
        }
    };

    useEffect(() => { loadData(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`${API_URL}/appointments/${editingId}`, form);
                setMsg('Appointment updated successfully.');
                setEditingId(null);
            } else {
                await axios.post(`${API_URL}/appointments`, form);
                setMsg('Appointment scheduled successfully.');
            }
            setForm({ PatientID: '', DoctorCode: '', AppointmentDate: '', Diagnosis: '', Treatment: '', Status: 'Pending' });
            loadData();
        } catch(err) { 
            setMsg('Action execution failed.'); 
        }
    };

    const handleEdit = (appt) => {
        setEditingId(appt.AppointmentID);
        const formattedDate = appt.AppointmentDate ? appt.AppointmentDate.substring(0, 16) : '';
        setForm({
            PatientID: appt.PatientID,
            DoctorCode: appt.DoctorCode,
            AppointmentDate: formattedDate,
            Diagnosis: appt.Diagnosis || '',
            Treatment: appt.Treatment || '',
            Status: appt.Status
        });
    };

    const handleDelete = async (id) => {
        if(window.confirm("Are you sure you want to delete this appointment?")) {
            await axios.delete(`${API_URL}/appointments/${id}`);
            setMsg('Record removed.');
            loadData();
        }
    };

    // Helper to render beautiful colored badges based on current status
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
        <div className="space-y-10 max-w-6xl mx-auto p-2">
            
            {/* FORM CONTAINER */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
                    <h2 className="text-xl font-bold text-gray-800">
                        {editingId ? '📝 Modify Appointment Details' : '📅 Schedule New Appointment'}
                    </h2>
                </div>

                <div className="p-6">
                    {msg && (
                        <div className="mb-6 rounded-xl bg-blue-50 border border-blue-200 p-4 text-sm font-medium text-blue-700 animate-fade-in">
                            ✨ {msg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Patient Name</label>
                                <select 
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                                    value={form.PatientID} 
                                    onChange={e => setForm({...form, PatientID: e.target.value})} 
                                    required
                                >
                                    <option value="">-- Choose Patient --</option>
                                    {patients.map(p => <option key={p.PatientID} value={p.PatientID}>{p.FirstName} {p.LastName}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Assigned Doctor</label>
                                <select 
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                                    value={form.DoctorCode} 
                                    onChange={e => setForm({...form, DoctorCode: e.target.value})} 
                                    required
                                >
                                    <option value="">-- Choose Doctor --</option>
                                    {doctors.map(d => <option key={d.DoctorCode} value={d.DoctorCode}>{d.DoctorName}</option>)}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Appointment Date/Time</label>
                                <input 
                                    type="datetime-local" 
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                                    value={form.AppointmentDate} 
                                    onChange={e => setForm({...form, AppointmentDate: e.target.value})} 
                                    required 
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Diagnosis Notes</label>
                                <textarea 
                                    rows="3"
                                    placeholder="Enter current diagnosis symptoms..."
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                                    value={form.Diagnosis} 
                                    onChange={e => setForm({...form, Diagnosis: e.target.value})} 
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Prescribed Treatment</label>
                                <textarea 
                                    rows="3"
                                    placeholder="Enter immediate treatment plan..."
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                                    value={form.Treatment} 
                                    onChange={e => setForm({...form, Treatment: e.target.value})} 
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Status</label>
                                <select 
                                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                                    value={form.Status} 
                                    onChange={e => setForm({...form, Status: e.target.value})}
                                >
                                    <option>Pending</option>
                                    <option>Completed</option>
                                    <option>Cancelled</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end pt-2">
                            <button 
                                type="submit" 
                                className={`w-full md:w-auto px-8 py-3 rounded-xl text-center font-semibold text-white shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                                    editingId 
                                        ? 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-400' 
                                        : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
                                }`}
                            >
                                {editingId ? 'Update Record' : 'Save Schedule'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* DATA TABLE CONTAINER */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
                    <h3 className="text-xl font-bold text-gray-800">📋 Scheduled Lists</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse whitespace-nowrap">
                        <thead>
                            <tr className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                                <th className="p-4 pl-6">Patient</th>
                                <th className="p-4">Doctor</th>
                                <th className="p-4">Appointment Date</th>
                                <th className="p-4 text-center">Status</th>
                                <th className="p-4 pr-6 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            {appointments.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center font-medium text-gray-400">
                                        No appointments found on record.
                                    </td>
                                </tr>
                            ) : (
                                appointments.map(appt => (
                                    <tr key={appt.AppointmentID} className="hover:bg-slate-50/70 transition-colors">
                                        <td className="p-4 pl-6 font-semibold text-gray-900">{appt.PatientName}</td>
                                        <td className="p-4 text-gray-600">{appt.DoctorName}</td>
                                        <td className="p-4 text-gray-500">
                                            {new Date(appt.AppointmentDate).toLocaleString(undefined, {
                                                dateStyle: 'medium',
                                                timeStyle: 'short'
                                            })}
                                        </td>
                                        <td className="p-4 text-center">
                                            <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full border ${getStatusBadge(appt.Status)}`}>
                                                {appt.Status}
                                            </span>
                                        </td>
                                        <td className="p-4 pr-6">
                                            <div className="flex space-x-2 justify-center">
                                                <button 
                                                    onClick={() => handleEdit(appt)} 
                                                    className="bg-amber-50 text-amber-700 hover:bg-amber-100 font-medium text-xs px-3 py-1.5 rounded-lg border border-amber-200 transition"
                                                >
                                                    Edit
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(appt.AppointmentID)} 
                                                    className="bg-rose-50 text-rose-700 hover:bg-rose-100 font-medium text-xs px-3 py-1.5 rounded-lg border border-rose-200 transition"
                                                >
                                                    Delete
                                                </button>
                                            </div>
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