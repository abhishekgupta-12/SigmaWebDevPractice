import React from 'react'
import { useSelector,useDispatch} from 'react-redux'

const Navbar = () => {
    const count=useSelector((state)=>state.counter.value)
  return (
    <div>
      <div>I am navbar{count}</div>
    </div>
  )
}

export default Navbar
