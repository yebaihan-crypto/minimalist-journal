
import React from 'react';
import { Task } from '../types';

interface ChecklistProps {
  tasks: Task[];
  onChange: (tasks: Task[]) => void;
}

const Checklist: React.FC<ChecklistProps> = ({ tasks, onChange }) => {
  const toggleTask = (id: string) => {
    onChange(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const updateTaskText = (id: string, text: string) => {
    onChange(tasks.map(t => t.id === id ? { ...t, text } : t));
  };

  const updateAnnotation = (id: string, annotation: string) => {
    onChange(tasks.map(t => t.id === id ? { ...t, annotation } : t));
  };

  const addTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      text: "",
      completed: false,
      annotation: ""
    };
    onChange([...tasks, newTask]);
  };

  return (
    <div className="space-y-6">
      {tasks.map((task) => (
        <div key={task.id} className="flex flex-col">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => toggleTask(task.id)}
              className={`w-6 h-6 border-2 border-gray-600 flex items-center justify-center transition-all ${task.completed ? 'bg-gray-800' : 'bg-transparent'}`}
            >
              {task.completed && <span className="text-white text-xs">✓</span>}
            </button>
            <input 
              type="text"
              value={task.text}
              onChange={(e) => updateTaskText(task.id, e.target.value)}
              className={`flex-1 bg-transparent border-none outline-none font-bold text-gray-800 ${task.completed ? 'line-through opacity-50' : ''}`}
              placeholder="任务名称..."
            />
          </div>
          <div className="ml-9 mt-1">
            <input 
              type="text"
              value={task.annotation}
              onChange={(e) => updateAnnotation(task.id, e.target.value)}
              className="w-full bg-transparent border-none outline-none handwritten text-orange-500 text-sm placeholder:text-gray-300"
              placeholder="添加感悟或补充..."
            />
          </div>
        </div>
      ))}
      <button 
        onClick={addTask}
        className="ml-9 text-gray-300 text-sm italic hover:text-gray-500 transition"
      >
        + Add Task
      </button>
    </div>
  );
};

export default Checklist;
