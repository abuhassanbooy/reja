console.log("Web server boshlash");
const express= require("express");
const app = express( ) ;


const fs = require("fs")

// MONGO DB chaqirish : 
const db = require('./server').db() ;
const mongodb = require('mongodb')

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
       console.log(data.ops) ;         // object ichida id bilan console.beradi bizga
    
        res.json(data.ops[0]);
    });
})

app.post('/delete-item', (req,res)=>{
    const id = req.body.id ;

    // console.log(id) ;
    // res.end('done') ;   /// id qabul qildik terminalda . 
    db.collection('plans')
    .deleteOne({_id: new mongodb.ObjectId(id)}, function (err, data){
        res.json({state:'success'}) ;
    });
})

app.get("/author" , (req,res) => {
     res.render("author" , {user:user}) 
    
})
//  EDIT QILISH UCHUN : 
app.post('/edit-item',(req,res)=>{
    const data = req.body;
    console.log(data) ;
    db.collection('plans').findOneAndUpdate({_id: new mongodb.ObjectId(data.id)},
{$set:{reja:data.new_input}},function(err,data){
    res.json({state:"oxshadi!!!!!!!!!"})
}) 
    //    res.end('shu yergacha tekshirib olamiz')
})




app.post('/delete-all',(req,res)=>{
    if(req.body.delete_all){
        db.collection('plans').deleteMany({},function(){
            res.json({state:"hama yoq ochib ketdi..."})
        })
    }
   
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