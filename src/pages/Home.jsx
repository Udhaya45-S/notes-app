import { useState } from "react";
import NoteCard from "../components/NoteCard.jsx";

export default function Home({ notes, onDelete, onPin }) {
  const [search, setSearch] = useState("");
  const text = search.toLowerCase();

  // search panni, pinned notes ah mela kaatudhu
  const visible = notes
    .filter((n) => (n.title + " " + n.content).toLowerCase().includes(text))
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="Search notes"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {visible.length === 0 ? (
        <p className="empty">
          {notes.length === 0 ? "No notes yet. Click “New note” to add one." : "No notes match your search."}
        </p>
      ) : (
        <div className="grid">
          {visible.map((n) => (
            <NoteCard key={n.id} note={n} onDelete={onDelete} onPin={onPin} />
          ))}
        </div>
      )}
    </>
  );
}
