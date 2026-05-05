const express = require("express");
const mongoose = require("mongoose");
const Employee = require("./models/Employee");

const app = express();
app.use(express.json());

// ✅ Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/employeeDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Employee API is running 🚀");
});

// ✅ 1. Add Employee
app.post("/add", async (req, res) => {
  try {
    const emp = new Employee(req.body);
    await emp.save();
    res.send("Employee Added");
  } catch (err) {
    res.send(err);
  }
});


// ✅ 2. View All Employees
app.get("/all", async (req, res) => {
  try {
    const data = await Employee.find();
    res.json(data);
  } catch (err) {
    res.send(err);
  }
});


// ✅ 3. Update Employee
app.put("/update/:id", async (req, res) => {
  try {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.send("Employee Updated");
  } catch (err) {
    res.send(err);
  }
});


// ✅ 4. Delete Employee
app.delete("/delete/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.send("Employee Deleted");
  } catch (err) {
    res.send(err);
  }
});


// ✅ Start Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


//thunder client post http://localhost:3000/add
/*
{
    "name": "John Doe",
    "department": "IT",
    "designation": "Software Engineer",
    "salary": 60000,
    "joiningDate": "2023-01-15"
}
*/      