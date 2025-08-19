const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  let sitName="Abhishek"
  let  searchText="abhishek" 
  let arr=["abhishek","Rohan","Tarkeshawar"]
  res.render("index",{sitName:sitName,searchText:searchText,arr})
})

app.get('/blog/:slug', (req, res) => {
    let blogTitle="Addidas why ad when?"
    let blogCotent="its very good brand "
    res.sendFile("index",{blogTitle:blogTitle,blogCotent:blogCotent})
  })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})