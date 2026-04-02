const express = require('express');
const app = express();
const booksRouter = require('./routes/books')

const port = 3000;

app.use(express.json());
app.use("/books",booksRouter);

app.listen(port,()=>{
    console.log("Server is Up and Running on port",port)
})