const express = require("express");
const mongoose = require("mongoose");

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/student");

// 🔹 Schema
const studentSchema = new mongoose.Schema({
    name: String,
    roll: Number,
    wad: Number,
    cc: Number,
    dsbda: Number,
    cns: Number,
    ai: Number
});

const Student = mongoose.model("Student", studentSchema);


// a,b,c 👉 Insert data
app.get("/insert", async (req, res) => {
    await Student.insertMany([
        { name: "Rahul", roll: 101, wad: 25, cc: 22, dsbda: 28, cns: 26, ai: 30 },
        { name: "Priya", roll: 102, wad: 30, cc: 29, dsbda: 27, cns: 25, ai: 28 },
        { name: "Amit", roll: 103, wad: 20, cc: 18, dsbda: 15, cns: 22, ai: 19 },
        { name: "Sneha", roll: 104, wad: 28, cc: 27, dsbda: 30, cns: 29, ai: 26 },
        { name: "Karan", roll: 105, wad: 15, cc: 20, dsbda: 18, cns: 17, ai: 16 }
    ]);
    res.send("Students Inserted");
});


// d,j 👉 Display table
app.get("/all", async (req, res) => {
    const data = await Student.find();
    const count = await Student.countDocuments();

    let html = `
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Student Table</title>
        <style>
            body { font-family: Arial; background:#f4f4f4; margin:0; }
            h2 { background:#333; color:white; padding:15px; text-align:center; margin:0; }
            table { width:100%; border-collapse:collapse; background:white; }
            th { background:#444; color:white; padding:12px; }
            td { padding:10px; text-align:center; }
            tr:nth-child(even){ background:#f2f2f2; }
            tr:hover { background:#ddd; }
            table, th, td { border:1px solid #ccc; }
        </style>
    </head>
    <body>

    <h2>Total Students: ${count}</h2>

    <table>
        <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>WAD</th>
            <th>DSBDA</th>
            <th>CNS</th>
            <th>CC</th>
            <th>AI</th>
        </tr>
    `;

    data.forEach(s => {
        html += `
        <tr>
            <td>${s.name}</td>
            <td>${s.roll}</td>
            <td>${s.wad}</td>
            <td>${s.dsbda}</td>
            <td>${s.cns}</td>
            <td>${s.cc}</td>
            <td>${s.ai}</td>
        </tr>`;
    });

    html += `</table></body></html>`;
    res.send(html);
});


// e 👉 DSBDA > 20
app.get("/dsbda", async (req, res) => {
    const data = await Student.find({ dsbda: { $gt: 20 } });
    res.json(data.map(s => s.name));
});


// f 👉 Increase marks by 10
app.get("/update", async (req, res) => {
    await Student.updateMany({}, { $inc: { wad: 10 } });
    res.send("WAD Marks Increased by 10");
});


// g 👉 >25 in all subjects
app.get("/top", async (req, res) => {
    const data = await Student.find({
        wad: { $gt: 25 },
        cc: { $gt: 25 },
        dsbda: { $gt: 25 },
        cns: { $gt: 25 },
        ai: { $gt: 25 }
    });
    res.json(data.map(s => s.name));
});


// h 👉 <40 in WAD and CNS
app.get("/low", async (req, res) => {
    const data = await Student.find({
        wad: { $lt: 40 },
        cns: { $lt: 40 }
    });
    res.json(data.map(s => s.name));
});


// i 👉 delete student
app.get("/delete/:name", async (req, res) => {
    await Student.deleteOne({ name: req.params.name });
    res.send("Deleted");
});


// Home route
app.get("/", (req, res) => {
    res.send(`
        <h2>Student API Running 🎓</h2>
        <ul>
            <li><a href="/insert">Insert Data</a></li>
            <li><a href="/all">View Table</a></li>
            <li><a href="/dsbda">DSBDA > 20</a></li>
            <li><a href="/top">Top Students</a></li>
        </ul>
    `);
});


// Start server
app.listen(3006, () => {
    console.log("Server running at http://localhost:3006");
});