import { useState } from "react";
import DashBoardLayouts from "./Layouts/DashboardLayout";
import "./index.css";
import {
  BrowserRouter,
  Routes,
  Router,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import WeatherApi from "./components/WeatherAPI";

function App() {
  const [isLoggedin , setIsLoggedin] = useState(false);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/Login" element={<Login setIsLoggedin = {setIsLoggedin}/>}></Route>
        <Route path="/dashboard" element = {isLoggedin ? <DashBoardLayouts/> : <Navigate to ="/login"/> }></Route>
        <Route path="/WeatherAPI" element = {<WeatherApi/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
