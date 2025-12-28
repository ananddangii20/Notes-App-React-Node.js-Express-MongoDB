import { Link } from "react-router-dom";
import "./note.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>📝 NotesApp</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/createnote">Create</Link>
      </div>
    </nav>
  );
}

export default Navbar;
