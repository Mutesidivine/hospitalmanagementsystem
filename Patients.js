import React, { useState } from 'react';
import axios from 'axios';

export default function Patients() {
    const [form, setForm] = useState({ FirstName: '', LastName: '', Gender: 'Male', Telephone: '', Address: '', RegistrationDate: '' });
    const [msg, setMsg] = useState('');
    const API_URL = 'http://localhost:5000/api';

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/patients`, form);
            setMsg('Patient saved successfully.');
            setForm({ FirstName: '', LastName: '', Gender: 'Male', Telephone: '', Address: '', RegistrationDate: '' });
        } catch (err) { setMsg('Error saving record.'); }
    };

    return (
        <div className="max-w-2xl bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-slate-800">Register New Patient</h2>
            {msg && <p className="mb-4 text-blue-600 font-medium">{msg}</p>}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <div><label className="block text-slate-700 text-sm font-medium mb-1">First Name</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.FirstName} onChange={e => setForm({...form, FirstName: e.target.value})} required /></div>
                <div><label className="block text-slate-700 text-sm font-medium mb-1">Last Name</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.LastName} onChange={e => setForm({...form, LastName: e.target.value})} required /></div>
                <div>
                    <label className="block text-slate-700 text-sm font-medium mb-1">Gender</label>
                    <select className="w-full border border-slate-300 p-2 rounded" value={form.Gender} onChange={e => setForm({...form, Gender: e.target.value})}>
                        <option>Male</option><option>Female</option>
                    </select>
                </div>
                <div><label className="block text-slate-700 text-sm font-medium mb-1">Telephone</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.Telephone} onChange={e => setForm({...form, Telephone: e.target.value})} required /></div>
                <div className="col-span-2"><label className="block text-slate-700 text-sm font-medium mb-1">Address</label><input type="text" className="w-full border border-slate-300 p-2 rounded" value={form.Address} onChange={e => setForm({...form, Address: e.target.value})} required /></div>
                <div className="col-span-2"><label className="block text-slate-700 text-sm font-medium mb-1">Registration Date</label><input type="date" className="w-full border border-slate-300 p-2 rounded" value={form.RegistrationDate} onChange={e => setForm({...form, RegistrationDate: e.target.value})} required /></div>
                <button type="submit" className="col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold p-2.5 rounded transition mt-2">Save Patient Record</button>
            </form>
        </div>
    );
}