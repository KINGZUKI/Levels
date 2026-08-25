import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Player from "./pages/Player";
import Scout from "./pages/Scout";
import Manager from "./pages/Manager";
import PlayerLearn from "./pages/PlayerLearn";
import ScoutLearn from "./pages/ScoutLearn";
import ManagerLearn from "./pages/ManagerLearn";
import Players from "./pages/Players";
import Scouting from "./pages/Scouting";
import Teams from "./pages/Teams";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {

  return (
    <div>
     <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/player" element={<Player />} />

        <Route path="/scout" element={<Scout />} />

        <Route path="/manager" element={<Manager />} />

        <Route 
path="/learn/player" 
element={<PlayerLearn />} 
/>


<Route 
path="/learn/scout" 
element={<ScoutLearn />} 
/>


<Route 
path="/learn/manager" 
element={<ManagerLearn />} 
/>
<Route 
path="/players" 
element={<Players />} 
/>

<Route path="/scouting" element={<Scouting />} />

<Route path="/teams" element={<Teams />} />

<Route path="/login" element={<Login />} />


      </Routes>
        <Footer />
    </div>
  );

}

export default App;