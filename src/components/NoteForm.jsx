import { useState } from "react";
import { useNavigate } from "react-router-dom";

const colors = ["#fff1a8", "#ffd3de", "#cfe8ff", "#d5f2c4"];

export default function NoteForm({ note, onSave, buttonText }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [color, setColor] = useState(note?.color || colors[0]);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Enter both a title and content");
      return;
    }
    onSave({ title: title.trim(), content: content.trim(), color });
    navigate("/");
  };

  return (
    <form className="form" onSubmit={handleSubmit} style={{ background: color }}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Write your note" rows="8" value={content} onChange={(e) => setContent(e.target.value)} />
      <div className="colors">
        {colors.map((c, i) => (
          <button
            type="button"
            key={c}
            aria-label={`Color ${i + 1}`}
            className={c === color ? "dot selected" : "dot"}
            style={{ background: c }}
            onClick={() => setColor(c)}
          />
        ))}
      </div>
      <button type="submit" className="button">{buttonText}</button>
    </form>
  );
}
