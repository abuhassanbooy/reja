console.log("Web server boshlash");
const express= require("express");
const app = express( ) ;


const fs = require("fs")

// MONGO DB chaqirish : 
const db = require('./server').db() ;


let user ;
fs.readFile("database/user.json", "utf8",(err,data)=>{
    if(err) {
        console.log("ERROR:",err)

    } else {
       user = JSON.parse(data) 
    }
}) ;

//     1 ) KIRISH  KODLARI :
app.use(express.static("public")) ; // public folder hamma uchun ochiq 
app.use(express.json()) ; // kirib kelayotgan json formatdagi malumotni objectga ozgartirib beradi.
app.use(express.urlencoded({extended: true})) ; // form request(traditional request ) degan narsa bor,
// formdan nimanidir post qilsak bizni express folderimiz qabul qilb oladi. 
 
 
//     2) SESSION KODLAR :


//      3) VIEWS CODE  : 
app.set("views", "views") ; // folderni korsatamiz .
app.set("view engine", "ejs")      // view engine ejs ekanligini korsatib beryapmiz. ejs orqali backend ichida html va css ni yasaymiz. 


//      4 ) ROUTING CODE :
app.post("/create-item", function(req,res){
    // console.log(req.body);
      console.log("user entered /create-item")
    const new_reja = req.body.reja
    // res.json({test: "success"}) ;
    // res.end("success")       //vaqtinchalikka

    db.collection("plans").insertOne({reja:new_reja},(err,data)=>{
        if(err){
            console.log(err);
            res.end("Nimadir xato ketdi");
        
        } else {
            res.end("Successfully qoshildi")
        }
    });
})

app.get("/author" , (req,res) => {
     res.render("author" , {user:user}) 
    
})


app.get("/",function(req, res){
    console.log("user entered /")
    db.collection("plans").find().toArray((err,data)=> {
        if(err){
            console.log(err);
            res.end("Something went wrong");
        } else {
            // console.log(data);
            res.render("reja",{items:data}) ;
        }
    })
    
}) ;
 

module.exports = app ;