import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all ${
        isScrolled
          ? "bg-black/60 backdrop-blur-lg shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
        {/* Logo */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold text-purple-400 tracking-wide"
        >
          MERI CUTIE
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li className="hover:text-purple-400 cursor-pointer transition"
          onClick={() => navigate("/")}
          >
            Home
          </li>
          <li className="hover:text-purple-400 cursor-pointer transition">
            About
          </li>
          <li className="hover:text-purple-400 cursor-pointer transition">
            Contact
          </li>
        </ul>

        {/* Right Side - Auth */}
        {user ? (
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-gray-300 text-sm">
              Hi, {user.email.split("@")[0]} 👋
            </span>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="hidden md:flex space-x-4">
            <button className="border border-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition"
            onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button className="bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition"
             onClick={() => navigate("/signup")}
            >
              Signup
            </button>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/80 backdrop-blur-md text-white px-6 py-4 space-y-4"
        >
          <p className="hover:text-purple-400 cursor-pointer"  onClick={() => navigate("/")}>Home</p>
          <p className="hover:text-purple-400 cursor-pointer">I love You</p>
          <p className="hover:text-purple-400 cursor-pointer">I love you</p>

          {user ? (
            <button
              onClick={handleLogout}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-2 rounded-lg hover:opacity-90 transition"
            >
              Logout
            </button>
          ) : (
            <div className="space-y-2">
              <button className="w-full border border-purple-500 py-2 rounded-lg hover:bg-purple-600 transition"
               onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button className="w-full bg-purple-500 py-2 rounded-lg hover:bg-purple-600 transition"
               onClick={() => navigate("/signup")}
              >
                Signup
              </button>
            </div>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
