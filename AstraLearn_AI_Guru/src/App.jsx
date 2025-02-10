import React from 'react';
import Sidebar from './components/SideBar/sidebar';
import Home from './components/home/home';
import Settings from "./components/SideBar/settings";
import { Route,Routes } from 'react-router-dom';
const App = () => {
  return (
    <>
      <Sidebar/>
      <Routes>
    <Route path="/settings" element={<Settings/>} />
   
    {/* <Home/> */}

   <Route path="/" element={<Home />} />

    </Routes>
    </>
  
  );
}

export default App; 