const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
console.log("i am in server.js");
console.log("i am in 1015")
app.listen(port,function (){
    console.log("server is running on port: http://localhost:"+port);
});