import { Link } from "react-router-dom";

export default function NoteCard({ note, onDelete, onPin }) {
  return (
    <article className="card" style={{ background: note.color }}>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <div className="actions">
        <button onClick={() => onPin(note.id)}>{note.pinned ? "Unpin" : "Pin"}</button>
        <Link to={`/edit/${note.id}`}>Edit</Link>
        <button onClick={() => onDelete(note.id)}>Delete</button>
      </div>
    </article>
  );
}
