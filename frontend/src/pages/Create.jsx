import { useState, useEffect } from "react";
import { createNote, updateNote } from "../api/notes";
import { useNavigate, useLocation } from "react-router-dom";
import "./pages.css";

function Create() {
  const navigate = useNavigate();
  const location = useLocation();

  const editingNote = location.state;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingNote) {
      await updateNote(editingNote._id, { title, content });
    } else {
      await createNote({ title, content });
    }

    navigate("/");
  };

  return (
    <div className="page">
      <h2>{editingNote ? "Edit Note" : "Create Note"}</h2>

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit">
          {editingNote ? "Update Note" : "Save Note"}
        </button>
      </form>
    </div>
  );
}

export default Create;
