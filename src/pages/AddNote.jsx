import NoteForm from "../components/NoteForm.jsx";

export default function AddNote({ onAdd }) {
  return <NoteForm onSave={onAdd} buttonText="Save note" />;
}
