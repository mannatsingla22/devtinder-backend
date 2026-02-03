const express=require("express");
const app=express();
const port=3000;

//request handler

app.use("/", (req, res)=>{
    res.send("hello ");
})

app.use("/test", (req, res)=>{
    res.send("hello from server");
})

app.use("/hello", (req,res)=>{
    res.send("hello from mannat");
})


app.listen(port,()=>{
    console.log("Server is running on port "+ port)
})


