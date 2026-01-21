const express = require("express")

const app = express()  // to create server instance

app.get('/',(req,res)=>{
    res.send("This is home page")
})

app.get('/about',(req,res)=>{
    res.send("This is about page")
})

app.get('/products',(req,res)=>{
    res.send("This is product page")
})

app.listen(3000) // this line will start server