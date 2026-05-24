import React from 'react';

function Analytics({ tasks }) {
  // عمليات حسابية ديناميكية مبنية على الـ State المشتركة
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="p-6 md:p-12 max-w-5xl mx-auto min-h-[85vh]">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Performance & Analytics</h1>
        <p className="text-gray-500">Statistical metrics regarding current project phases and deliverables.</p>
      </header>

      {/* Grid Cards - Responsive Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* بطاقة إجمالي المهام */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-gray-400 font-medium text-sm uppercase tracking-wider">Total Tasks</h3>
            <p className="text-4xl font-bold text-slate-800 mt-2">{totalTasks}</p>
          </div>
          <div className="text-3xl bg-indigo-50 p-3 rounded-lg text-indigo-600">📊</div>
        </div>

        {/* بطاقة المهام قيد الانتظار */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-gray-400 font-medium text-sm uppercase tracking-wider">Pending Phases</h3>
            <p className="text-4xl font-bold text-amber-600 mt-2">{pendingTasks}</p>
          </div>
          <div className="text-3xl bg-amber-50 p-3 rounded-lg text-amber-600">⏳</div>
        </div>

        {/* بطاقة المهام المكتملة */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-gray-400 font-medium text-sm uppercase tracking-wider">Completed Modules</h3>
            <p className="text-4xl font-bold text-emerald-600 mt-2">{completedTasks}</p>
          </div>
          <div className="text-3xl bg-emerald-50 p-3 rounded-lg text-emerald-600">✅</div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;