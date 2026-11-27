import React, { useState } from "react";
import api from "../api";

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const token = localStorage.getItem("token");
    
    if (!token) {
      setError("Vous n'êtes pas connecté.");
      return;
    }

    try {
      const res = await api.post(
        "/tasks",
        { title },
        {
          headers: { "x-auth-token": token },
        }
      );
      addTask(res.data);
      setTitle("");
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        setError(err.response.data.msg || "Erreur lors de l'ajout de la tâche.");
      } else {
        setError("Impossible de joindre le serveur.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-group">
      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
      <input
        type="text"
        placeholder="Ajouter une tâche ..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="btn" style={{ marginTop: "10px" }}>
        Ajouter Tâche
      </button>
    </form>
  );
};

export default TaskForm;