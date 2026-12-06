console.log("Web server boshlash");
const express= require("express");
const app = express( ) ;
const http = require("http")

const fs = require("fs")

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
    console.log(req.body)
    res.json({test: "success"}) ; 
})

app.get("/author" , (req,res) => {
     res.render("author" , {user:user}) 
})


app.get("/",function(req, res){
    res.render("reja") ;
}) ;
 

// oxirida server hosil qilib olamiz. http --core modul. 
const server  = http.createServer(app) ;
let PORT = 3000 ;
server.listen(PORT , function(){
    console.log(`the server is running succesfully on port:${PORT}, http://localhost:${PORT}`);
}) 