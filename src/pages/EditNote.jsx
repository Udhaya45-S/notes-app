import { useParams } from "react-router-dom";
import NoteForm from "../components/NoteForm.jsx";

export default function EditNote({ notes, onUpdate }) {
  const { id } = useParams();
  const note = notes.find((n) => n.id === Number(id));

  if (!note) return <p className="empty">Note not found.</p>;

  return <NoteForm note={note} onSave={(data) => onUpdate(note.id, data)} buttonText="Save changes" />;
}
