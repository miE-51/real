
import { Link } from "react-router-dom";
import DarkToggle from "./DarkToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow">
      <Link to="/" className="font-bold text-primary">MORO AI AGENCY</Link>
      <div className="flex items-center gap-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
        <DarkToggle />
      </div>
    </nav>
  );
}
