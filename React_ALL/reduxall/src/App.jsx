import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import { useSelector,useDispatch} from 'react-redux'
import { increment,decrement ,muliplay, incrementByAmount} from './redux/counter/counterSlice'

function App() {
 const count=useSelector((state)=>state.counter.value)
const dispatch=useDispatch()
  return (
    <>
      <div>
      <Navbar/>
        <button onClick={()=>dispatch(decrement())}>-</button>
        currently count is:{count}
        <button onClick={()=>dispatch(increment())}>+</button>
        <button onClick={()=>dispatch(muliplay())}>*</button>
      </div>
    </>
  )
}

export default App
