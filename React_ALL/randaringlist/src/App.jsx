import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const[showBtn,setshowBtn]=useState(true)
  const[todo,setTodo]=useState([
    {
      title:"Hey",
      disc:"hello i am flipkart"
    },
    {
      title:"hello",
      disc:"Hey i am Amazon"
    },
    {
      title:"hello customer",
      disc:"hello i am customer flipkart"
    },
  ]);

  const Todo = ({ todo }) => {
    return (
      <>
        <div className="todo">{todo.title}</div>
        <div className="todo">{todo.disc}</div>
      </>
    );
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      
      {showBtn?<button>show btn is true</button>:<button>show btn is false</button>}
       {/*showBtn && <button>button for list</button>*/}
      <div className="card">
        <button onClick={() => setshowBtn(!showBtn)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
     
       {todo.map(todo=>{
        return <div key={todo.title}> 
          <div>
            {todo.title}
          </div>
          <div>
            {todo.disc}
          </div>
        </div>
       })}
       
       {todo.map((item, index) => (
        <Todo key={index} todo={item} />
      ))}
    </>
  )
}

export default App
