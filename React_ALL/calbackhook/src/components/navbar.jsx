
import React, { memo } from 'react'
const Navbar = ({adjective,getadjective}) => {
  console.log("hello i ma ....")
  return (
    <div>
      i am {adjective} Navbar
      <button onClick={()=>{getadjective()}}>{getadjective()}</button>
    </div>
  )
}

export default memo (Navbar)
