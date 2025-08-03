import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="w-full bg-gray-100 p-4 flex justify-between items-center border-b">
      <Link to="/billing" className="text-blue-600 font-semibold">Billing</Link>
      <Link to="/admin" className="text-blue-600 font-semibold">Admin</Link>
    </div>
  );
}

export default Header;
