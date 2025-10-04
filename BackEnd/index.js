import express from 'express'
import bp from 'body-parser'
import cors from 'cors'
import mysql from 'mysql2'

const PORT=9000
const App=new express()

App.use(bp.json())
App.use(cors({origin: "*",methods: ["GET", "POST", "PUT", "DELETE"]}))    //Cross Orgin...

let connection=mysql.createConnection({
    host:"localhost",
    port:3306,
    user:"root",
    password:"",
    database:"shoppingcart"
})

connection.connect((err)=>{
    if(err)
        console.log(err)
    else
        console.log("Connected to MySQL")
})

//REST API's -->Representational State Transport Protocol-Application Program Interface
App.get("/:myname",(req,resp)=>{ //"/" -->UR-->Rest End Point, (req,resp) -->callback
    //req-->Request object has params as property
    //resp-->Response object has a method called send
    let myname=req.params.myname;
    resp.send("Welcome Mr."+myname)
})

/*
let allProducts=[{pid:100,pname:"Banana",price:80,qty:1},
    {pid:101,pname:"Orange",price:180,qty:1},
    {pid:102,pname:"Apple",price:300,qty:1},
    {pid:103,pname:"Mango",price:301,qty:1}
]
*/
//Another rest End point..2nd
App.get("/api/getAllProducts",(req,resp)=>{
    connection.query("select * from products",(err,result)=>{
        if(err)
            console.log(err)
        else
            resp.send(result)
    })
})


App.listen(PORT,()=>{
    console.log("Server listening on PORT"+PORT)
})