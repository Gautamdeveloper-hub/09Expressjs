
const express = require("express")
const app = express()

const PORT = 3000;



app.get("/" , (req,res)=>{
    res.send("<h1> home page </h1>")
});



app.get("/about" , (req,res)=>{
  res.send("<h2> i am about page </h2>")
})


app.get("/contact-us", (req,res)=>{
  res.send(`

    <form  action="/submit" method="POST">
    <input type="text" name="name" id="name" placeholder="Enter name"  />
     <button type="submit">submit </button>
    </form>
    `);
})


app.post("/submit" ,(req,res)=>{
  res.send("<p> form submitted successfully.. </p> ")
})


app.listen( PORT , () =>{
  console.log( `Server running on address http://localhost:${PORT} `);
})

