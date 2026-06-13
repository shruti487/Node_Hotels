// var fs = require("fs");
// var os = require("os");
// var user = os.userInfo();
// console.log(user);
// console.log(`Hi ${user.username}, welcome!`);
// fs.appendFile("greet.txt", `Hi ${user.username}, welcome!`, (err) => {
//   if (err) {
//     console.error("Error writing to file:", err);
//   } else {
//     console.log("Greeting saved to file.");
//   }
// });

// app.get('/idli', (req, res) => {
//   var idli = {
//     name: "Idli",
//     price: 20,
//     sambhar: true,
//     nariyal_chutney: true,
//     type: "Rava Idli"
//   }
//   res.send({
//     message: "Sure sir, we have idli available.",
//     item: idli
//   })
// })


const express = require('express');
const app = express();
const db = require("./db"); // Import the database connection
const personRoutes = require('./routes/PersonRoutes');
const menuRoutes = require('./routes/MenuRoutes');

const bodyParser = require("body-parser"); //req.body to read the data sent by the client in the request body
app.use(bodyParser.json()); // Middleware to parse JSON request bodies

app.get('/', function (req, res) {
  res.send("Welcome to my hotel!")
});

// Importing and using the routes for person and menu
app.use('/person', personRoutes);
app.use('/menu', menuRoutes);

app.listen(3000, (err) => {
  if (err) {
    console.log("Error starting server:", err);
  } else {
    console.log("Server is running on port 3000");
  }
});