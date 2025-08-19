import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(10)

  return (
    <>
       <div>
          <div className='count'>this is count {count}</div>
          <button onClick={()=>{setCount(count+1)}}>click to add one</button>
       </div>
    </>
  )
}

export default App
