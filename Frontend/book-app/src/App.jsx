import React from 'react'
import Navbar from "./components/Navbar"
import Banner from "./components/Banner"
import Footer from "./components/Footer"
import Freebook from './components/Freebook'
import Home from "./home/Home";
import {Routes,Route} from "react-router-dom"
import Cour from "./courses/Cour"; 
import Signup from './components/Signup'


function  App  () {
  return (
    <>
    {/*<Home/>
    <Course/>*/}
    <div className="dark:bg-slate-900 dark:text-white">
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/course" element={<Cour/>} />
      <Route path="/signup" element={<Signup/>} />
   
    </Routes>
    </div>
    </>
  )
}

export default App