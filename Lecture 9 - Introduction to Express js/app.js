//External module
const express = require ('express');


const app = express();

app.get("/",(req, res, next) => {
    console.log("Came is first middleware", req.url, res.method);
    //res.send("<p>Came is first middleware</p>");
    next();
});
app.post("/submit-details",(req, res, next) => {
    console.log("Came is second middleware", req.url, res.method);
    res.send("<p>Welcome to complete coding Node.js series</p>");
});
app.use("/",(req, res, next) => {
    console.log("Came is annother middleware", req.url, res.method);
    res.send("<p>Came is annother middleware</p>");
    next();
});

const PORT = 3002
app.listen(PORT, ()=>{
    console.log(`Server running on address http://localhost:${PORT}`);
});