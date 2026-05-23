const mysql=require('mysql2');
const express=require("express");
const app=express();
let port=3000;
app.use(express.urlencoded({extended:true}));
app.use(express.json());


app.set("view engine","ejs");
app.use(express.static("public"));

const connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'project_login',
    password:'Risha@26',
});
app.get("/",(req,res)=>{
    res.render("home.ejs");
})
app.get("/user",(req,res)=>{
    res.render("signUp.ejs");
})
app.post("/user/db",(req,res)=>{
    let{username,password}=req.body;
    console.log(req.body);
    let q=`INSERT INTO user(username,password)VALUES('${username}','${password}')`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let q1=`SELECT * FROM user`;
            try{
                connection.query(q1,(err,result)=>{
                    if(err) throw err;
                    res.render("db.ejs",{result});
                })
            }catch(err){
                res.send("db error!");
            }
        })
    }catch(err){
        console.log("err occured");
    }
})
app.post("/user/login",(req,res)=>{
    res.send("login successfully");
    // let{username}=req.params;
    // let q=`SELECT * FROM user WHERE username='${username}'`;
    // try{
    //     connection.query(q,(err,result)=>{
    //         if(err) throw err;
    //         if(username!=`${username}`){
    //          res.send("does not exist");
    //         }
    //           else{
    //            res.send("exist");
    //           } 
    //     })
    // }catch(err){
    //       res.send("db error");
    // }
})

app.listen(port,()=>{
    console.log("App is listening to port 3000");
})