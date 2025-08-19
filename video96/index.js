//const express = require('express')
import express from "express";
import mongoose from "mongoose";
import { Todo } from "./models/todo.js"; 

let conn=await mongoose.connect("mongodb://localhost:27017/todo")
const app = express()
const port = 3000

app.get('/', (req, res) => {
    const todo=new Todo({title:"hey i am abhishek",disc:"i am abhishek pershuing b.tech in cimputer science engineering ",isDone:false,days:Math.random()*45+10*Math.random()})
    todo.save();
    res.send("hello abhishek gupta")

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})