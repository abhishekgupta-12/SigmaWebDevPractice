import React from "react"
import Navbar from "./components/navbar.jsx"
import Footer from "./components/footer.jsx"
import Card from "./components/Card.jsx"
function App() {
  return (
    <>
    <Navbar/>
    <Footer/>
    <div className="card">
     <Card title="Card 1" discription="welcome to abhishek blog" />
     <Card title="Card 2" discription="welcome to abhishek blog" />
     <Card title="Card 3" discription="welcome to abhishek blog" />
   </div>
    </>
  )
}

export default App
