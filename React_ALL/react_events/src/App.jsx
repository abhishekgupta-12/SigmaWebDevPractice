import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  //const[name,setName]=useState("Abhishek")
  const[form,setForm]=useState({name:"",phone:""})

  const click=(e)=>{
      //setName(e.targer.value)
      alert("this is buttion")
  }
const inputVal=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
    console.log(form  )
}

  return (
    <>
        <button onClick={click}> click me</button>

        <input type="text" name='name'value={form.name} onInput={inputVal}/>
        <input type="text" name='phone'value={form.phone} onInput={inputVal}/>
    </>
  )
}

export default App
