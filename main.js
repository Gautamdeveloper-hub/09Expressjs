const express = require('express')
const app = express();

const PORT =4000;
app.get("/", (req, res) => {
  res.send(" home");
});

// app.put("/user",(req,res)=>{
//   res.send(" got a put method /user")
// })

app.delete("/user", (req, res) => {
  res.send(" got a delete method /user");
});


app.listen( PORT,()=>{
  console.log(` server running http://localhost:${PORT}`)
})