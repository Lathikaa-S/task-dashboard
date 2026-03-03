import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-6">
      <Link to="/" className="hover:text-yellow-400">
        Home
      </Link>
      <Link to="/tasks" className="hover:text-yellow-400">
        Tasks
      </Link>
    </nav>
  );
}

export default Navbar;