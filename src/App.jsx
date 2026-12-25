import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import AddNote from "./pages/AddNote.jsx";
import EditNote from "./pages/EditNote.jsx";

export default function App() {
  // Local Storage la irundhu notes load pannudhu
  const [notes, setNotes] = useState(
    () => JSON.parse(localStorage.getItem("notes")) || []
  );

  // notes maarum bodhu ellam save aagum
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (data) =>
    setNotes([{ ...data, id: Date.now(), pinned: false }, ...notes]);

  const updateNote = (id, data) =>
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...data } : n)));

  const deleteNote = (id) => {
    if (window.confirm("Delete this note?")) {
      setNotes(notes.filter((n) => n.id !== id));
    }
  };

  const togglePin = (id) =>
    setNotes(notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home notes={notes} onDelete={deleteNote} onPin={togglePin} />} />
          <Route path="/add" element={<AddNote onAdd={addNote} />} />
          <Route path="/edit/:id" element={<EditNote notes={notes} onUpdate={updateNote} />} />
        </Routes>
      </main>
    </>
  );
}
