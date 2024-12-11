import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAuth, signOut } from "firebase/auth";
import { app } from "../firebase/firebase.config";
import Loading from "../pages/Loading";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const auth = getAuth(app);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Monitor authentication state
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  // Logout function with toast notification
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("You have logged out successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      console.log("User logged out");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("An error occurred while logging out!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  // Loading state
  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <div className="navbar bg-base-100 mt-3 sticky top-0 z-50 w-11/12 mx-auto">
        <div className="navbar-start">
          <Link to="/" className="text-2xl font-bold text-primary">
            Career Guide Pro
          </Link>
        </div>

        {/* Mobile Navbar */}
        <div className="navbar-end lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-ghost text-xl"
          >
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </div>

        {/* Desktop Navbar */}
        <div className={`navbar-center hidden lg:flex`}>
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : "text-gray-700"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : "text-gray-700"
                }
              >
                My Profile
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blogs"
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : "text-gray-700"
                }
              >
                Blogs
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden ${menuOpen ? "block" : "hidden"}`}>
          <ul className="menu menu-vertical px-1">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : "text-gray-700"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : "text-gray-700"
                }
              >
                My Profile
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blogs"
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : "text-gray-700"
                }
              >
                Blogs
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navbar-end">
          {user ? (
            <div className="flex items-center space-x-4">
              <div
                className="tooltip tooltip-bottom"
                data-tip={`${user.displayName || "User"}\n${user.email}`}
              >
                <img
                  src={user.photoURL || "https://i.ibb.co/MBtjqXQ/default-user.png"}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-primary"
                />
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-outline btn-primary"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
      
      <ToastContainer />
    </>
  );
};

export default Navbar;
