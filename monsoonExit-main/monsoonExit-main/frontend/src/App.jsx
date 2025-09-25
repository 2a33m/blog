import { useState } from "react";
import Home from "./components/Home";
//Some code missing here!!!
import Navbar from "./components/Navbar";
import Add from "./components/Add";
import { Route, Routes } from "react-router-dom";
import Edit from "./components/Edit";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Add />} />
         <Route  path='/edit/:id' element={<Edit/>}/>
      </Routes>
    </>
  );
}

export default App;
