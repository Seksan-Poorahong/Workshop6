const express = require("express");
const app = express();
const port = 3000;

employees=[
    {"id":1,"name":"test","position":"manger","salary":"60000"},
    {"id":2,"name":"test1","position":"Programmer","salary":"30000"},
    {"id":3,"name":"test2","position":"System Anelyst","salary":"50000"},
    {"id":4,"name":"test3","position":"Admin","salary":"40000"},
];

app.get('/',(req,res)=>{
    res.send("ยินดีต้อนรับเข้าสู้เว็ปไซต์");
})
app.get('/employees',(req,res)=>{
    res.json(employees);
})
app.get('/employee/:id',(req,res)=>{
    const empid = parseInt(req.params.id);
    const employee = employees.find(e=>e.id==empid);
    res.json(employee);
})
app.get('/employee',(req,res)=>{
    const position = req.query.position;
    const filter=employees.filter(e=>e.position.toLocaleLowerCase()
    ===position.toLocaleLowerCase());
    res.json(filter);
})
app.get('/salary',(req,res)=>{
    const {min,max} = req.query;
    const filsealary = employees.filter(e=>e.salary>=min && e.salary<=max);
    res.json(filsealary);
})
app.listen(port,() =>{
    console.log("Server is Running....");
})