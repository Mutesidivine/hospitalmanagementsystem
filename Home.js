import React from "react";

function Home() {    
  return (
    <div className="space-y-8 max-w-5xl mx-auto p-2">
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-md">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Welcome to Your Medical Center Dashboard
        </h1>
        <p className="mt-2 text-blue-100 max-w-xl text-sm md:text-base">
          Manage patient records, schedule appointments, and coordinate medical personnel quickly and efficiently.
        </p>
      </div>

      {/* Quick Overview Stats Cards */}
      <div>
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          📊 Today's System Overview
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Total Patients</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">1,248</h3>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl font-bold">
              👥
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Appointments</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">42</h3>
            </div>
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl font-bold">
              📅
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Active Doctors</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">18</h3>
            </div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-xl font-bold">
              🩺
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;