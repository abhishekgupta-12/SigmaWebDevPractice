const express=require('express')
const router=express.Router()


router.get('/', (req, res) => {
    res.send('Hello this is home  blog')
  })
router.get('/about', (req, res) => {
    res.send('Hello this is about page')
  })

  router.get('/blogpost/:slug', (req, res) => {
    res.send(`fetch the blogpost ${req.params.slug}`)
  })

  module.exports=router