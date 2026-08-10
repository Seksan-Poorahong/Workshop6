const express = require("express");
const app = express();
const port = 5000;

student=[{
    "name": "Alice",
    "id": "6512345678",
    "major": "Computer Science"
}]

app.get('/',(req,res)=>{
    res.send("Hello Express");
})

app.get('/about',(req,res)=>{
    res.send("about me");
})

app.get('/contact',(req,res)=>{
    res.send("contact me");
})

app.get('/student',(req,res)=>{
    res.json(student);
})

app.get('/product/:id',(req,res)=>{
    const stdid = parseInt(req.params.id);
    const studentid = student.find(e=>e.id==stdid);
    res.json(student);
})

app.get('/Square',(req,res)=>{
    const num = parseFloat(req.query.number);
    const result = num * num;
    res.json(Square = {result});
})

app.get('/grade',(req,res)=>{
    const score = req.query.score;
    if(score >= 80) {grade = 'A';}
    else if(score >= 70) {grade = 'B';}
    else if(score >= 60) {grade = 'C';}
    else if(score >= 50) {grade = 'D';}
    else if(score <= 50) {grade = 'F';}
    res.json(grade);
})

app.listen(port,() =>{
    console.log("Server is Running....");
})