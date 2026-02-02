import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Welcome to Online Course Platform</h1>
      <Link to="/register">Register</Link> | <Link to="/login">Login</Link> | <Link to="/courses">Courses</Link>
    </div>
  );
};

export default Home;
