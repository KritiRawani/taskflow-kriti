import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext<any>(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <h1
        className="font-bold text-lg cursor-pointer"
        onClick={() => navigate("/projects")}
      >
        TaskFlow 
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-sm">
          {user?.name || "User"}
        </span>

        <button
          onClick={handleLogout}
          className="bg-white text-blue-600 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;