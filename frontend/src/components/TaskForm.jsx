// frontend/src/components/TaskForm.jsx
import React, { useState } from "react";
import api from "../api";

/**
 * Formulaire d'ajout d'une tâche.
 * Valide le titre côté client, envoie POST /tasks avec le token JWT
 * (header x-auth-token) puis notifie le parent via addTask.
 *
 * @component
 * @param {Object} props
 * @param {(task: Object) => void} props.addTask - Callback appelé avec la tâche créée par l'API.
 * @returns {JSX.Element} Formulaire avec champ titre, message d'erreur et bouton d'envoi.
 */
const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }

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