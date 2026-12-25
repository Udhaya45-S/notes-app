import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">My Notes</Link>
      <Link to="/add" className="button">New note</Link>
    </header>
  );
}
