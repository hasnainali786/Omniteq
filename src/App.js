import React,{useEffect, useState} from 'react'
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";
import Home from './components/Home/Home';

function App() {

  // const navigate = useNavigate();
  // const location = useLocation();
  // const userARGames = JSON.parse(localStorage.getItem("UserArGames"))

  return (
    <Routes>
      <Route exact path="/" element={<Home />} />
    </Routes>
    )
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    textAlign: "center",
    background: "#000",
    color: "#fff",
    fontSize: "24px",
    padding: "20px",
  },
  text: {
    maxWidth: "80%",
  },
};

export default App;
