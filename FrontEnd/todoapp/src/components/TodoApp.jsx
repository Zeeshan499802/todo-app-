import React, { useEffect, useState } from "react";
import { MdDelete, MdEditSquare } from "react-icons/md";
import axios from "axios";

const TodoApp = () => {
  const [task, setTask] = useState([]);
  const [inputvalue, setInputValue] = useState("");

  // Add new todo
  const AddButton = async () => {
    try {
      if (inputvalue.trim() !== "") {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/todoadd/",
          {
            name: inputvalue,
            completed: false,
          }
        );
        setTask((prevTask) => [...prevTask, response.data]);
        setInputValue("");
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  // Toggle completed
  const toggleCompleted = async (taskId) => {
    try {
      const taskToUpdate = task.find((t) => t.id === taskId);
      if (taskToUpdate) {
        const response = await axios.put(
          `http://127.0.0.1:8000/api/updateTodo/${taskId}/update/`,
          {
            completed: !taskToUpdate.completed,
          }
        );

        const updatedTasks = task.map((t) =>
          t.id === taskId ? { ...t, completed: response.data.completed } : t
        );

        setTask(updatedTasks);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/TodoList/");
      setTask(response.data);
    } catch (error) {
      console.log("error", error);
    }
  };

  // Delete Tasks
  const deleteTask = async (taskId) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/deleteTodo/${taskId}/delete/`
      );
      const updatedTask = task.filter((task) => task.id !== taskId);
      setTask(updatedTask);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-2xl p-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-blue-900 mb-6">
          ✨ My To-do App
        </h1>

        {/* Input + Button */}
        <div className="flex items-center gap-3 mb-6">
          <input
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 shadow-sm 
            focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-100 placeholder-gray-500"
            type="text"
            placeholder="Enter a task..."
            value={inputvalue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button
            onClick={AddButton}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl font-semibold 
            hover:bg-blue-700 active:scale-95 transition transform duration-200 shadow-md"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
          {task.length === 0 ? (
            <p className="text-center text-gray-500 italic">No tasks yet...</p>
          ) : (
            task.map((tasks) => (
              <div
                key={tasks.id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div
                  className={`cursor-pointer font-medium text-lg ${
                    tasks.completed
                      ? "line-through text-gray-500"
                      : "text-gray-800"
                  }`}
                  onClick={() => toggleCompleted(tasks.id)}
                >
                  {tasks.name}
                </div>
                <div className="flex gap-4 text-xl text-gray-600">
                  <span
                    onClick={() => deleteTask(tasks.id)}
                    className="cursor-pointer hover:text-red-500 transition"
                  >
                    <MdDelete />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
