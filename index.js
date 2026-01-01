require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('Hello World!')
})
//request is coming and response is going
app.get('/twitter',(req,res)=>{
    res.send("hello this is me")
})

app.get('/login',(req,res)=>{
    res.send("<h1>login</h1>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
