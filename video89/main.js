const express = require('express')
const blog = require('./Routes/blog')


const app = express()
const port = 3000
app.use(express.static('public'))
app.use('/blog',blog)
//it is get request 
app.get('/', (req, res) => {
  console.log("hello this is get request ")
  res.send('Hello World11!')
})
//it is post request
app.post('/', (req, res) => {
  console.log("this is post request ")
  res.send('Hello World post')
})

app.put('/', (req, res) => {
  console.log("this is put request ")
  res.send('Hello World put')
})
app.get('/index', (req, res) => {
  res.sendFile('templates/index.html',{root:__dirname})
})

app.get('/api', (req, res) => {
  res.json({a:1,b:3,c:5,d:6,e:10,name:["harray","jarry"]})
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})