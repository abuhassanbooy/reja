console.log("Web server boshlash");
const express= require("express");
const app = express( ) ;
const http = require("http")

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

app.get("/hello" , function (req , res){
    // res.end("Hello world ");
    // res.end("<h1> Hello world </h1> ");
    //   res.end(`<h1 style="backround: red" > Hello world </h1> `)
      res.end("<h1> Hello world </h1> "); 

});

app.get("/gift" , function (req , res){
      res.end("<h1> Siz sovgalar sahifasidasiz. </h1> "); 

});
 

// oxirida server hosil qilib olamiz. http --core modul. 
const server  = http.createServer(app) ;
let PORT = 3000 ;
server.listen(PORT , function(){
    console.log("the server is running succesfully on port: ", PORT);
})