import { useState, useEffect, useRef } from 'react'

import './App.css'

function App() {

  const [like, setLike] = useState(true)
  const [text, setText] = useState('hello')
  const[name,setName]=useState('abhishek')
  const[age,setAge]=useState(20);
  function liked(e) {
    setLike(e.target.checked)
  }

  function textChange(e) {
       setText(e.target.value);
  }



  return (
    <>
      <div>
        <label htmlFor="">

          <input type="checkbox"
            onClick={liked} />
          i like this
        </label>
        <p >You{like ? ' like' : '   Did not like'}</p>
      </div>

      <div>
          <input value={text} onChange={textChange} />
          <p>You Type:{text}</p>
          <button onClick={()=>setText('hello')}>Reset</button>
      </div>

      <div>
        <input value={name} onChange={(e)=>{
         setName( e.target.value)
        }} />

        <button onClick={(e)=>setAge(age+1)}>IncrementAGE</button>
        <p>Your Name:{name} And Age:{age}</p> 
      </div>
    </>
  )
}

export default App
