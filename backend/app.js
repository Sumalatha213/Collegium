var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyparser = require('body-parser');
const FirstRoutes = require("./Routes/FirstRoutes");




var app = express();

const fs = require('fs');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Create uploads directory if it doesn't exist
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log('Uploads directory created:', uploadDir);
}


mongoose.connect("mongodb+srv://manieerr:MIPNDBX9D5fzG8aE@cluster0.3ke41.mongodb.net/")
.then(result => {
  console.log("Connected successfully")
})
.catch(err => {
  console.log("hello")
})

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(cors());
app.use(bodyparser.json());


app.use("/",FirstRoutes);


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.post("/h",function(req,res){
  return res.status(200).json(req.body);

})
console.log("hello");
app.listen(9000,function()
{
  console.log("server started")
})

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
