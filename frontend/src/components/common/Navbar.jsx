import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            🏥 MedLink
          </Link>
          
          <div className="flex gap-4">
            <Link to="/" className="hover:text-gray-200">Home</Link>
            
            {currentUser ? (
              <>
                <Link to="/admin" className="hover:text-gray-200">Dashboard</Link>
                <button onClick={logout} className="hover:text-gray-200">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/admin/login" className="hover:text-gray-200">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}