import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from "./Components/Navbar/Header";
import Sidebar from "./Components/Sidebar/Sidebar";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Courses from "./Components/Courses/Courses";


// import Styles 
import './App.css'
import ShowCourses from "./Components/Courses/ShowCourses";
import Students from "./Components/Students/Students";
import Grades from "./Components/Grades/Grades";
import Material from "./Components/Materials/Materials";
import CoursePage from "./Components/Courses/Course_Page";
import AuthPage from "./Pages/auth";
import ProfilePage from "./Components/Profile/Profile";
export default function App() {
  const location = useLocation();

  // Hide Sidebar & Navbar for Login and Register pages
  const hideLayout = ["/login", "/register"].includes(location.pathname);

  return (
    <div className="flex">
      {/* Show Sidebar only when not in Login/Register */}
      {!hideLayout && <Sidebar />}

      <div className="flex flex-col flex-1">
        {/* Show Navbar only when not in Login/Register */}
        {!hideLayout && <Navbar />}

        {/* Page Content */}
        <main
          className={` bg-gray-100 transition-all duration-300 ${
            !hideLayout ? "mt-[70px] lg:ml-[200px]  w-[100% - 200px] " : ""
          }`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            {/* <Route path="/login" element={<Login />} /> */}
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<Register />} />
            {/* <Route path="/courses" element={<Courses />} /> */}
            <Route path="/courses" element={<CoursePage />} />
            <Route path="/show-courses" element={<ShowCourses />} />
            <Route path="/material" element={<Material />} />
            <Route path="/students" element={<Students />} />
            <Route path="/grades" element={<Grades />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
