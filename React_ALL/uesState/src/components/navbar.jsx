import React,{useEffect} from 'react'

const Navbar = ({color}) => {
    useEffect(()=>{
        alert("coloer is change")
    },[color])
  return (
    <div>
        <h1>hello i am navbar:{color}</h1>
    </div>
  )
}

export default Navbar
