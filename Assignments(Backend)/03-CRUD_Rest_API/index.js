//All questions in this fileee

// let books = [
// { id: 1, title: "Atomic Habits", author: "James Clear", genre: "self-help", price: 499 },
// { id: 2, title: "Deep Work", author: "Cal Newport", genre: "self-help", price: 450 },
// { id: 3, title: "1984", author: "George Orwell", genre: "fiction", price: 350 },
// { id: 4, title: "Sapiens", author: "Yuval Noah Harari", genre: "history", price: 599 }
// ];


const express = require('express');

const app = express();

app.use(express.json());

let books = [
    { id: 1, title: "Atomic Habits", author: "James Clear", genre: "self-help", price: 499 },
    { id: 2, title: "Deep Work", author: "Cal Newport", genre: "self-help", price: 450 },
    { id: 3, title: "1984", author: "George Orwell", genre: "fiction", price: 350 },
    { id: 4, title: "Sapiens", author: "Yuval Noah Harari", genre: "history", price: 599 }
];


// Que_1 — Read All
app.get('/books',(req,res)=>{
    res.status(200).json(books);
});


// Que_1 — Read One Book
app.get('/books/:id',(req,res)=>{
    let {id} = req.params;

    let book = books.find((b)=>{
        return b.id === Number(id);
    });

    if(!book){
        return res.status(404).json({msg: "book not found"});
    }

    res.status(200).json(book);
});


// Que_2 — Search by Genre(query)
//http://localhost:4000/search?genre=fiction
app.get('/search',(req,res)=>{
    let {genre} = req.query;

    let result = books.filter((b)=>{
        return b.genre === genre;
    });

    res.status(200).json(result);
});


// Que_3 — Add a Book (POST)
app.post('/books',(req,res)=>{
    let newBook = req.body;
    books.push(newBook);

    res.status(201).json({msg: "Book added successfully",book: newBook});
});


// Que_4 — Update Price(PUT)
app.put('/books/:id',(req,res)=>{
    let {id} = req.params;
    let {price} = req.body;

    let book = books.find((b)=>{
        return b.id === Number(id);
    });

    if(!book){
        return res.status(404).json({msg: "book not found"});
    }
    book.price = price;

    res.status(200).json({msg: "Price updated successfully", book: book});
});



// Que_5 — Delete a Book(DELETE)
app.delete('/books/:id',(req,res)=>{
    let {id} = req.params;

    let bookExists = books.find((b)=>{
        return b.id === Number(id);
    });

    if(!bookExists){
        return res.status(404).json({msg: "book not found"});
    }

    books = books.filter((b)=>{
        return b.id !== Number(id);
    });

    res.status(200).json({msg: "Book deleted successfully"});
});


app.listen(4000,() =>{
    console.log("Server is running on port 4000");
});