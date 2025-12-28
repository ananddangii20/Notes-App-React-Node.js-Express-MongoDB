import { useEffect, useState } from "react";
import { getNotes, deleteNote } from "../api/notes";
import NoteCard from "../components/NoteCard";
import { useNavigate } from "react-router-dom";
import "./pages.css";

function Home() {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    const data = await getNotes();
    setNotes(data);
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this note?")) {
      await deleteNote(id);
      loadNotes();
    }
  };

  const handleEdit = (note) => {
    navigate("/createnote", { state: note });
  };

  return (
    <div className="page">
      <h2>All Notes</h2>

      {notes.length === 0 && <p>No notes found</p>}

      {/* GRID CONTAINER */}
      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
