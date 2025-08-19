import { useState,useEffect} from 'react';
import './App.css';
import Navbar from './acomponents/navbar.jsx';

function App() {
  const[card,setCard]=useState([])

  const fetchdata=async()=>{
    let a=await fetch("https://jsonplaceholder.typicode.com/posts")
    let data=await a.json();
    setCard(data)
    //console.log(data)
  }
 useEffect(() => {
  fetchdata()
 }, [])
 

  return (
    <>
    <Navbar />

    <div className="card">
      {card.map((card)=>{
       return <div className='card-tems' key={card.id}>
          <h1> this is title:{card.title}</h1>
          <p>{card.body}</p>
          <h3>{card.userId}</h3>
        </div>
      })}
    </div>
    </>
  );
}

export default App;
