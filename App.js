import { useState } from "react";
import Login from "./Login";
import CreateAccount from "./CreateAccount";
import Dashboard from "./Dashboard";

function App() {
  const [page, showpage] = useState("Login");

  // Helper function to style the top navigation buttons dynamically
  const tabClass = (tabName) =>
    `px-6 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
      page === tabName
        ? "bg-white text-blue-600 shadow-sm"
        : "text-blue-100 hover:bg-blue-400 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col">
      {/* MENUS (Hidden when on the Dashboard) */}
      {page !== "Dashboard" && (
        <header className="w-full bg-blue-600 py-4 shadow-md">
          <div className="max-w-md mx-auto flex justify-center gap-4 bg-blue-500/50 p-1.5 rounded-full backdrop-blur-sm">
            <button 
              onClick={() => showpage("Login")} 
              className={tabClass("Login")}
            >
              Sign In
            </button>
            <button 
              onClick={() => showpage("CreateAccount")} 
              className={tabClass("CreateAccount")}
            >
              Register
            </button>
          </div>
        </header>
      )}

      {/* PAGES DISPLAY REGION */}
      <div className={`flex-1 ${page !== "Dashboard" ? "flex items-center justify-center pb-16" : ""}`}>
        {page === "Login" && <Login showpage={showpage} />}
        {page === "CreateAccount" && <CreateAccount showpage={showpage} />}
        {page === "Dashboard" && <Dashboard showpage={showpage} />}
      </div>
    </div>
  );
}

export default App;