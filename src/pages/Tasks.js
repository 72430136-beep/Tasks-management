import React, { useState } from 'react';

function Tasks({ tasks, onAddTask, onDeleteTask, onToggleComplete }) {
  const [taskInput, setTaskInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskInput.trim() === '') return;
    
    onAddTask(taskInput.trim()); // استدعاء دالة الإضافة من الملف الرئيسي
    setTaskInput('');
  };

  return (
    <div className="p-4 md:p-12 max-w-4xl mx-auto min-h-[85vh]">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Workspace Dashboard</h1>
        <p className="text-gray-500">Add, manage, and track your engineering workflows dynamically.</p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Enter a new engineering milestone..."
          className="flex-1 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold p-3 px-6 rounded-lg shadow-md transition-all whitespace-nowrap"
        >
          Add Task
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {tasks.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <span className="text-3xl block mb-2">📋</span>
            No tasks listed yet. Start by adding your first milestone above!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-slate-200 text-sm font-semibold uppercase">
                  <th className="p-4 pl-6">Status</th>
                  <th className="p-4 w-full">Task Description</th>
                  <th className="p-4 pr-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {tasks.map((task) => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 pl-6">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleComplete(task.id)}
                        className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 cursor-pointer"
                      />
                    </td>
                    <td className="p-4">
                      <span className={`text-base font-medium ${task.completed ? 'line-through text-gray-400' : 'text-slate-700'}`}>
                        {task.text}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-center">
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 font-medium py-1.5 px-4 rounded-md text-sm transition-all"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Tasks;