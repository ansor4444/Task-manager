import React, { useState, useEffect } from "react";
import {
  Trash2,
  CheckCircle,
  Circle,
  Plus,
  LayoutGrid,
  ListTodo,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Vazifa qo'shish
  const addTask = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  // Vazifani o'chirish
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Holatni o'zgartirish
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <div className="max-w-2xl mx-auto">
        {/* Header - Statistika bilan */}
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
              Mening Rejalarim
            </h1>
            <p className="text-slate-500 mt-2 text-lg">
              Bugun uchun samarali kun tilayman!
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-right">
            <span className="block text-2xl font-bold text-indigo-600">
              {completedCount}/{tasks.length}
            </span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Bajarildi
            </span>
          </div>
        </header>

        {/* Input qismi */}
        <form onSubmit={addTask} className="relative mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Yangi vazifa qo'shing..."
            className="w-full bg-white border-none shadow-xl shadow-slate-200/50 rounded-2xl py-5 px-6 pr-16 text-lg focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
          />
          <button
            type="submit"
            className="absolute right-3 top-3 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-colors shadow-lg shadow-indigo-200"
          >
            <Plus size={24} />
          </button>
        </form>

        {/* Vazifalar ro'yxati */}
        <div className="space-y-4">
          <AnimatePresence>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`transition-colors ${task.completed ? "text-emerald-500" : "text-slate-300 group-hover:text-indigo-400"}`}
                    >
                      {task.completed ? (
                        <CheckCircle size={28} />
                      ) : (
                        <Circle size={28} />
                      )}
                    </button>
                    <span
                      className={`text-lg font-medium transition-all ${task.completed ? "line-through text-slate-400" : "text-slate-700"}`}
                    >
                      {task.text}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20">
                <div className="bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <ListTodo className="text-slate-400" size={32} />
                </div>
                <h3 className="text-slate-500 font-medium">
                  Hozircha vazifalar yo'q
                </h3>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
