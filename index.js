const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "intership"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected ✅");
    }
});

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});


// Registration Save
app.post("/register", (req, res) => {

    const { name, email, date, course } = req.body;

    const sql = `
        INSERT INTO registrations
        (name, email, course_date, course)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, date, course], (err, result) => {

        if (err) {
            console.log("MySQL Error:", err);
            return res.send("Error while saving data");
        }

        res.redirect("/admin");
    });
});

// Admin Dashboard
app.get("/admin", (req, res) => {

    db.query(
        "SELECT * FROM registrations",
        (err, result) => {

            if (err) {
                console.log(err);
                return res.send("Database Error");
            }

            res.render("admin", {
                registrations: result
            });
        }
    );

});

// Approve
app.post("/approve/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "UPDATE registrations SET status='Approved' WHERE id=?",
        [id],
        (err) => {

            if (err) {
                console.log(err);
            }

            res.redirect("/admin");
        }
    );

});

app.post("/reject/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM registrations WHERE id=?",
        [id],
        (err) => {

            if (err) {
                console.log(err);
                return res.send("Delete Error");
            }

            res.redirect("/admin");
        }
    );

});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});