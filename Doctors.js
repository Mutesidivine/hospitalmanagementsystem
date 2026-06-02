import React, { useState } from 'react';
import axios from 'axios';

export default function Doctors() {
    const [form, setForm] = useState({ DoctorCode: '', DoctorName: '', Specialization: '', Telephone: '', Email: '', HireDate: '' });
    const [msg, setMsg] = useState('');
    const API_URL = 'http://localhost:5000/api';

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/doctors`, form);
            setMsg('Doctor structured successfully.');
            setForm({ DoctorCode: '', DoctorName: '', Specialization: '', Telephone: '', Email: '', HireDate: '' });
        } catch (err) { setMsg('Error storing profile.'); }
    };

    return (
        <div className="max-w-2xl bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-slate-800">Add New Doctor Profile</h2>
            {msg && <p className="mb-4 text-blue-600 font-medium">{msg}</p>}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <div><label className="block text-slate-700 text-sm font-medium mb-1">Doctor Code</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.DoctorCode} onChange={e => setForm({...form, DoctorCode: e.target.value})} required /></div>
                <div><label className="block text-slate-700 text-sm font-medium mb-1">Full Name</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.DoctorName} onChange={e => setForm({...form, DoctorName: e.target.value})} required /></div>
                <div><label className="block text-slate-700 text-sm font-medium mb-1">Specialization</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.Specialization} onChange={e => setForm({...form, Specialization: e.target.value})} required /></div>
                <div><label className="block text-slate-700 text-sm font-medium mb-1">Telephone</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.Telephone} onChange={e => setForm({...form, Telephone: e.target.value})} required /></div>
                <div className="col-span-2"><label className="block text-slate-700 text-sm font-medium mb-1">Email</label><input type="email" className="w-full border border-slate-300 p-2 rounded" value={form.Email} onChange={e => setForm({...form, Email: e.target.value})} required /></div>
                <div className="col-span-2"><label className="block text-slate-700 text-sm font-medium mb-1">Hire Date</label><input type="date" className="w-full border border-slate-300 p-2 rounded" value={form.HireDate} onChange={e => setForm({...form, HireDate: e.target.value})} required /></div>
                <button type="submit" className="col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold p-2.5 rounded transition mt-2">Add Doctor Record</button>
            </form>
        </div>
    );
}