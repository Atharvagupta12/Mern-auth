import React from "react";
import Navbar from "./components/Navbar";
import {Route, BrowserRouter as Router, Routes} from "react-router-dom"
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function  App() {
  return (
    <div className=" p-5 min-h-screen bg-black text-white">
      <Router>
      <Navbar />

      <Routes>
        <Route path="" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>

      
      </Routes>
      </Router>
    </div>
  );
};

export default App;
