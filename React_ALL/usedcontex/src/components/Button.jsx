import React from 'react'
import Component1 from './component1'
import { counterContext } from '../context/context'
import { useContext } from 'react'
const Button = () => {
     const value=useContext(counterContext)
  return (
    <div>
      <button onClick={() => value.setCount((count) => count + 1)}><><Component1/></>i am button </button>
    </div>
  )
}

export default Button
