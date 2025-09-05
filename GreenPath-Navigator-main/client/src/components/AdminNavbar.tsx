import { Button } from "./ui/button";
import { useAuth } from "@/context/AuthContext";
import { Link } from 'react-router-dom';

const AdminNavbar = () => {
  const { logout } = useAuth(); // Get the logout function from context

  return (
    <header className="bg-forestGreen text-lightSand">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <div className="text-lg font-bold text-lightSand">
          <Link to="/admin" className="text-secondary text-2xl hover:text-leafGreen">
            GreenPath Admin
          </Link>
        </div>
        <nav className="flex space-x-6">
          <Link to="/admin/dashboard" className="hover:text-leafGreen">
            Dashboard
          </Link>
          <Link to="/admin/ideas" className="hover:text-leafGreen">
            User Ideas
          </Link>
          {/* Removed Leaderboard link as per user request */}
          {/* <Link to="/admin/leaderboard" className="hover:text-leafGreen">
            Leaderboard
          </Link> */}
        </nav>
        <Button 
          variant="ghost" 
          className="ml-4 bg-skyBlue text-lightSand hover:bg-leafGreen"
          onClick={logout} // Call logout function on click
        >
          Log Out
        </Button>
      </div>
    </header>
  );
};

export default AdminNavbar;
