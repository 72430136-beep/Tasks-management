import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import Analytics from './pages/Analytics';
import About from './pages/About';

function App() {
  // تعريف الـ State هنا لتوزيعها على صفحة المهام والإحصائيات معاً
  const [tasks, setTasks] = useState([]);

  // دالة إضافة مهمة
  const handleAddTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  // دالة حذف مهمة
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // دالة تغيير حالة المهمة
  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <Router>
      <div dir="ltr" className="font-sans min-h-screen bg-gray-50 text-gray-800">
        {/* Navigation Bar */}
        <nav className="bg-slate-900 p-4 text-white shadow-md flex justify-between items-center px-6 md:px-12">
          <div className="text-xl font-bold tracking-wide text-indigo-400">TaskFlow BE</div>
          <div className="space-x-4 md:space-x-6 font-medium">
            <Link to="/" className="hover:text-indigo-300 transition-colors">Home</Link>
            <Link to="/tasks" className="hover:text-indigo-300 transition-colors">Tasks</Link>
            <Link to="/analytics" className="hover:text-indigo-300 transition-colors">Analytics</Link>
            <Link to="/about" className="hover:text-indigo-300 transition-colors">About</Link>
          </div>
        </nav>

        {/* تمرير البيانات والدوال عبر الـ Props للصفحات المعنية */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={
            <Tasks 
              tasks={tasks} 
              onAddTask={handleAddTask} 
              onDeleteTask={handleDeleteTask} 
              onToggleComplete={toggleComplete} 
            />
          } />
          <Route path="/analytics" element={<Analytics tasks={tasks} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;