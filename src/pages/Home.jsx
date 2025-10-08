import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { motion } from "framer-motion";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center relative overflow-hidden">
      {/* Floating background glow */}
      <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 top-20 left-20 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 bottom-20 right-20 animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="z-10"
      >
        {user ? (
          <>
            <h1 className="text-5xl font-bold mb-4 text-white">
              Welcome, <span className="text-purple-400">{user.email}</span> 👋
            </h1>
            <p className="text-gray-400 text-lg mb-6">
              You’ve successfully logged in. Explore and build amazing things 🚀
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold py-2 px-6 rounded-lg shadow-lg hover:opacity-90 transition"
            >
              Logout
            </motion.button>
          </>
        ) : (
          <>
            <h1 className="text-5xl font-bold mb-4 text-white">
              Welcome  <span className="text-purple-400">MERI BAKUDI 💓</span> 
            </h1>
            <p className="text-gray-400 text-lg">
              Ye love theme tere liye banaya ... muaaahhh 💋
              <br />
              Please login or signup to get started.
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Home;
