import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import AIChat from "./pages/AIChat";
import Home from "./pages/Home";
import Mood from "./pages/Mood";
import Builder from "./pages/Builder";
import Result from "./pages/Result";
import Favorites from "./pages/Favorites";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Map from "./pages/Map";
import FavoriteDetail from "./pages/FavoriteDetail";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mood" element={<Mood />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/result" element={<Result />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/map" element={<Map />} />
        <Route path="/favorites/:id" element={<FavoriteDetail />} />
        <Route path="/ai" element={<AIChat />} />
      </Routes>
    </>
  );
}

export default App;