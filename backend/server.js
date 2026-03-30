const express = require("express");
const app = express();

app.use(express.json());

app.get('/',(req, res)=>{
    res.send("i am running")
})

app.listen(5000, ()=>{
    console.log("i am running on import 5000")
})