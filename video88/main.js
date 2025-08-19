const express = require('express')
const app = express()
const port = 3000
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Hello World! how are you')
})
app.get('/home', (req, res) => {
    res.send('Home Page')
  })

  /*app.get('/about', (req, res) => {
    res.send('Welcome to About us page')
  })

  app.get('/contact', (req, res) => {
    res.send('Welcome to contact us page ')
  })

  app.get('/blog/intro-abhi', (req, res) => {
    res.send('Welcome to blog page how are you abhi')
  })*/
 
    app.get('/blog/:slug/:abhi', (req, res) => {
        res.send(`hello ${req.params.slug} and ${req.params.abhi} `)
      })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})