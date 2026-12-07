const http = require("http")  ;

const mongodb = require("mongodb")

 
let db ;
const connectionString = "mongodb+srv://abuhassanbooy:Hassan_1881@cluster0.shqdpqh.mongodb.net/Reja"

mongodb.connect(connectionString, {
    useNewUrlParser:true,
     useUnifiedTopology:true},
    (err,client) => {
        if(err) console.log("error on connection MongoDB") ;
        else {
            console.log("MongoDb connection succeed");
            module.exports = client ;
const app = require("./app") ;
   const server  = http.createServer(app) ;
let PORT = 3000 ;
server.listen(PORT , function(){
    console.log(`the server is running succesfully on port:${PORT}, http://localhost:${PORT}`);
}) 
        }
    })





 
