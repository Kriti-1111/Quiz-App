var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// getting-started.js
const mongoose = require('mongoose');
var cors =require("cors");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/usersRoute');
var professorRouter = require('./routes/professor');
var adminRoute =require('./routes/adminRoute')
var questionRouter =require('./routes/questionRoute')

var app = express();
app.use(cors());

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use("/api/questions", questionRouter);
app.use('/users', usersRouter); 
app.use('/professor',professorRouter);
app.use("/api/admin", adminRoute);

main().catch(err => console.log(err));

async function main() {
  await mongoose
  .connect(
    process.env.MONGO_URI,//'mongodb+srv://user:useR123@cluster0.1hi41tl.mongodb.net/',
    {
        dbName: "user_database",
    } 
   ).then((data) => {
        console.log("Connected to the MangoDB successfully", data.connection.name);
    });

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

module.exports = app;
