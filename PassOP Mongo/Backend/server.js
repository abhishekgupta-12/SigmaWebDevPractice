const express = require('express')
const { MongoClient } = require('mongodb');
const bodyparser=require('body-parser')
 const dotenv=require('dotenv')
 const cors=require ('cors')
 dotenv.config()
const url = process.env.MONGO_URI;
const client = new MongoClient(url);

const dbName='passop'
const app=express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())

client.connect();
//get all the password
app.get('/', async(req, res) => {
  const db=client.db(dbName);
  const collection=db.collection('passwords');
  const findResult= await collection.find({}).toArray();
  res.json(findResult)
})
//save the all password 
app.post('/', async(req, res) => {
  const password=req.body
  const db=client.db(dbName);
  const collection=db.collection('passwords');
  const findResult= await collection.insertOne(password); 
  res.json({success:true,result:findResult}) 
})
//Delete a password 
app.delete('/', async(req, res) => {
  const password=req.body
  const db=client.db(dbName);
  const collection=db.collection('passwords');
  const findResult= await collection.deleteOne(password); 
  res.json({success:true,result:findResult}) 
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})