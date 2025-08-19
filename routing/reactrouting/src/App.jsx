import { useState } from 'react'
import Navbar from './components/navbar.jsx'
import './App.css'
import Home from './components/home.jsx'
import Login from './components/login.jsx'
import About from './components/about.jsx'
import User from './components/user.jsx'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'

function App() {
  
  const router=createBrowserRouter([
    {
      path:"/",
      element:<><Navbar/><Home /></>
    },
    {
      path:"/login",
      element:<> <Navbar/><Login /></>
    },
    {
      path:"/about",
      element:<> <Navbar/><About/></>
    },
    {
      path: "/user/:username",
      element: <> <Navbar/><User/></>
    }
  ])
  return (
    <> 
      <RouterProvider router={router}/>
    </>
  )
}

export default App
