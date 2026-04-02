const express = require('express');
const router = express.Router();

const books = []

router.get("/",(req,res)=>{
    res.send("Here is the list of books!");
})
router.post("/",(req,res)=>{
    const {name} = req.body;
    const newBook = {id:books.length+1,name}
    books.push(newBook);
    console.log(newBook);
    res.send("Book has been added!")
})

module.exports = router;