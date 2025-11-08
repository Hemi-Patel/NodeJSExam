const express=require ('express');
const port = 8000;
const app = express();
const path=require('path');

const db=require("./Config/db")

app.use(express.urlencoded());
app.use(express.json());

app.use('/api',require('./Routes/index.routes'))

app.listen(port,(err)=>{
    (err)?console.log(err):console.log(`server is running at http://localhost:${port}`);
    
})