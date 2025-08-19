import React from 'react'
import './Card.css'

const Card = (props) => {
  return (
    <div>
          <div className="Card" style={{overflow:"hidden"}}>
            <img src='https://foundersguide.com/wp-content/uploads/2020/11/programming-1.jpg' width={300} style={{border:"2px solid black "}}></img>
           <h1>{props.title}</h1>
           <h2>{props.discription}</h2>
          </div>
    </div>
  )
}

export default Card
