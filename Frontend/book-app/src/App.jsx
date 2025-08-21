import React from 'react'
import Navbar from "./components/Navbar"
import Banner from "./components/Banner"
import Footer from "./components/Footer"
import Freebook from './components/Freebook'
import Home from "./home/Home";
import {Routes,Route} from "react-router-dom"
import Cour from "./courses/Cour"; 
import Signup from './components/Signup'
import  { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthProvider'
import { Navigate } from 'react-router-dom'
function  App  () {
  const [authUser,setauthUser]=useAuth()
    console.log(authUser)
  return (
    <>
    {/*<Home/>
    <Course/>*/}
    <div className="dark:bg-slate-900 dark:text-white">
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/course" element={authUser?<Cour/>:<Navigate to="/signup"/>} />
      <Route path="/signup" element={<Signup/>} />
   
    </Routes>
    <Toaster/>
    </div>
    </>
  )
}

export default App