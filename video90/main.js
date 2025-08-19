import express from'express';
const app = express()
const port = 3000

//midelwhare-1
app.use((req,res,next)=>{
     console.log('M1');
    // res.send("hello this is m1");
     next()

    
})

//midelwhare-2
app.use((req,res,next)=>{
  console.log('M2')
  next();
})
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('Hello World!.............')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})