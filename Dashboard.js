import { useState } from "react";
import Patients from "./Patients";
import Doctors from "./Doctors";
import Home from "./Home";
import Appointments from "./Appointments";
import Report from "./Report";
import Logout from "./Logout";

function Dashboard({ showpage }) {
  const [p, setpage] = useState("Home");

  // Helper function to dynamically style active vs inactive tabs
  const navItemClass = (pageName) =>
    `w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-3 ${
      p === pageName
        ? "bg-blue-600 text-white shadow-md"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between p-6 shrink-0">
        <div className="space-y-8">
          {/* Dashboard Header / Brand */}
          <div>
            <h1 className="text-xl font-bold text-gray-800 tracking-wide">
              Medical Center
            </h1>
            <p className="text-xs text-gray-400 font-medium">Management System</p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <button onClick={() => setpage("Home")} className={navItemClass("Home")}>
              <span>🏠</span> Home
            </button>

            <button onClick={() => setpage("Patients")} className={navItemClass("Patients")}>
              <span>👥</span> Add Patients
            </button>

            <button onClick={() => setpage("Appointments")} className={navItemClass("Appointments")}>
              <span>📅</span> Add Appointments
            </button>

            <button onClick={() => setpage("Doctors")} className={navItemClass("Doctors")}>
              <span>🩺</span> Add Doctors
            </button>

            <button onClick={() => setpage("Report")} className={navItemClass("Report")}>
              <span>📊</span> View Report
            </button>
          </nav>
        </div>

        {/* Logout Section Container */}
        <div className="pt-4 border-t border-gray-100">
          <Logout showpage={showpage} />
        </div>
      </aside>

      {/* MAIN CONTENT WINDOW */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl p-8 shadow-sm border border-gray-100 min-h-[calc(100vh-4rem)]">
          {p === "Home" && <Home />}
          {p === "Patients" && <Patients />}
          {p === "Appointments" && <Appointments />}
          {p === "Doctors" && <Doctors />}
          {p === "Report" && <Report />}
        </div>
      </main>

    </div>
  );
}

export default Dashboard;