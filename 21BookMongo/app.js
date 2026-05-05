const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/book");

const app = express();
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/bookDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// ✅ Home Route
app.get("/", (req, res) => {
  res.send("Book API Running 🚀");
});


// ✅ 1. Add Book
app.post("/add", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.send("Book Added");
  } catch (err) {
    res.send(err);
  }
});


// ✅ 2. Get All Books
app.get("/all", async (req, res) => {
  try {
    const data = await Book.find();
    res.json(data);
  } catch (err) {
    res.send(err);
  }
});


// ✅ 3. Update Book
app.put("/update/:id", async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    res.send("Book Updated");
  } catch (err) {
    res.send(err);
  }
});


// ✅ 4. Delete Book
app.delete("/delete/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.send("Book Deleted");
  } catch (err) {
    res.send(err);
  }
});


// ✅ Start Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


//post : http://localhost:3000/add
// {
//     "title" : "The Great Gatsby",
//     "author" : "F. Scott Fitzgerald",
//     "price" : 10.99,
//     "genre" : "Novel"
// }