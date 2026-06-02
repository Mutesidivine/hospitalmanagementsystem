import React, { useState } from "react";

function CreateAccount({ showpage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        if (showpage) showpage("Login"); 
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error creating account:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-center text-3xl font-bold tracking-tight text-gray-800">
              Create Account
            </h2>
            <p className="mt-2 text-center text-sm text-gray-500">
              Get started with your new profile
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input 
              type="text" 
              placeholder="Choose a username" 
              required 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 transition-all duration-200"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200 transition-all duration-200"
            />
          </div>
          
          <button 
            type="submit"
            className="w-full rounded-lg bg-emerald-600 py-3 text-center font-semibold text-white shadow-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-200"
          >
            Create Account
          </button>

          {showpage && (
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => showpage("Login")}
                className="font-medium text-emerald-600 hover:text-emerald-500 hover:underline focus:outline-none"
              >
                Sign In
              </button>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default CreateAccount;