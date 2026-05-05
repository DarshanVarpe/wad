const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// 🔗 Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/music");

// 🔹 Schema
const songSchema = new mongoose.Schema({
    songname: String,
    film: String,
    music_director: String,
    singer: String,
    actor: String,
    actress: String
});

const Song = mongoose.model("Song", songSchema);

app.get('/favicon.ico', (req, res) => res.status(204));

app.get("/", (req, res) => {
    res.send(`
        <h2>Music API Working 🎵</h2>
        <ul>
            <li><a href="/insert">Insert Songs</a></li>
            <li><a href="/all">View All Songs</a></li>
            <li><a href="/director/AR Rahman">Songs by Director</a></li>
        </ul>
    `);
});

// a,b,c 👉 Insert 5 songs
app.get("/insert", async (req, res) => {
    await Song.insertMany([
        { songname: "Song1", film: "Film1", music_director: "AR Rahman", singer: "Arijit" },
        { songname: "Song2", film: "Film2", music_director: "AR Rahman", singer: "Shreya" },
        { songname: "Song3", film: "Film3", music_director: "Pritam", singer: "Arijit" },
        { songname: "Song4", film: "Film4", music_director: "Pritam", singer: "Sonu" },
        { songname: "Song5", film: "Film5", music_director: "Anu Malik", singer: "Lata" }
    ]);
    res.send("5 Songs Inserted");
});


// d 👉 Count + display all
app.get("/all", async (req, res) => {
    const data = await Song.find();
    const count = await Song.countDocuments();

    let html = `
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Music Table</title>
        <style>
            body {
                font-family: Arial;
                margin: 0;
                padding: 0;
                background: #f4f4f4;
            }

            h2 {
                text-align: center;
                padding: 15px;
                background: #333;
                color: white;
                margin: 0;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 10px;
                background: white;
            }

            th {
                background: #444;
                color: white;
                padding: 12px;
            }

            td {
                padding: 10px;
                text-align: center;
            }

            tr:nth-child(even) {
                background: #f2f2f2;
            }

            tr:hover {
                background: #ddd;
            }

            table, th, td {
                border: 1px solid #ccc;
            }
        </style>
    </head>
    <body>

    <h2>Total Songs: ${count}</h2>

    <table>
        <tr>
            <th>Song</th>
            <th>Film</th>
            <th>Music Director</th>
            <th>Singer</th>
            <th>Actor</th>
            <th>Actress</th>
        </tr>
    `;

    data.forEach(s => {
        html += `
        <tr>
            <td>${s.songname}</td>
            <td>${s.film}</td>
            <td>${s.music_director}</td>
            <td>${s.singer}</td>
            <td>${s.actor || "-"}</td>
            <td>${s.actress || "-"}</td>
        </tr>`;
    });

    html += `
    </table>
    </body>
    </html>
    `;

    res.send(html);
});

// e 👉 Songs by Music Director
app.get("/director/:name", async (req, res) => {
    const data = await Song.find({ music_director: req.params.name });
    res.json(data);
});


// f 👉 Director + Singer
app.get("/director/:d/singer/:s", async (req, res) => {
    const data = await Song.find({
        music_director: req.params.d,
        singer: req.params.s
    });
    res.json(data);
});


// g 👉 Delete song
app.get("/delete/:name", async (req, res) => {
    await Song.deleteOne({ songname: req.params.name });
    res.send("Song Deleted");
});


// h 👉 Add new song
app.get("/add", async (req, res) => {
    await Song.create({
        songname: "NewSong",
        film: "NewFilm",
        music_director: "AR Rahman",
        singer: "Arijit"
    });
    res.send("New Song Added");
});


// i 👉 Singer + Film
app.get("/singer/:s/film/:f", async (req, res) => {
    const data = await Song.find({
        singer: req.params.s,
        film: req.params.f
    });
    res.json(data);
});


// j 👉 Update actor & actress
app.get("/update/:name", async (req, res) => {
    await Song.updateOne(
        { songname: req.params.name },
        { actor: "Ranbir", actress: "Alia" }
    );
    res.send("Updated");
});


// start server
app.listen(3005, () => {
    console.log("Server running at http://localhost:3005");
});