import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import TaskForm from "../components/TaskForm";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks", {
          headers: { "x-auth-token": token },
        });
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTasks();
  }, [navigate]);

  const addTask = (task) => {
    setTasks([task, ...tasks]);
  };

  const toggleTask = async (id, isCompleted) => {
    try {
      const token = localStorage.getItem("token");
      await api.put(`/tasks/${id}`, { isCompleted: !isCompleted }, {
        headers: { "x-auth-token": token },
      });
      setTasks(tasks.map(task => 
        task._id === id ? { ...task, isCompleted: !isCompleted } : task
      ));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/tasks/${id}`, { headers: { "x-auth-token": token } });
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>Mes Tâches</h1>
      <TaskForm addTask={addTask} />
      <ul className="task-list">
        {tasks.map((task) => (
          <li
            key={task._id}
            className={`task-item ${task.isCompleted ? "completed" : ""}`}
          >
            <span 
              onClick={() => toggleTask(task._id, task.isCompleted)} 
              style={{ cursor: 'pointer', flex: 1 }}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task._id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tasks;