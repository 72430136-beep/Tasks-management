import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 md:p-20 min-h-[85vh] bg-gradient-to-b from-indigo-50 to-white">
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-6 tracking-tight">
        Manage Your Tasks <span className="text-indigo-600">Smartly</span>
      </h1>
      <div className="flex space-x-4">
        <Link to="/tasks" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all">
          Go to Dashboard
        </Link>
        <Link to="/about" className="bg-white hover:bg-gray-100 text-indigo-600 border border-indigo-200 font-semibold py-3 px-6 rounded-lg shadow-sm transition-all">
          Learn More
        </Link>
      </div>
    </div>
  );
}

export default Home;