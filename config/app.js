let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let mongoose = require('mongoose');
let session = require('express-session');
let passport = require('passport');

let indexRouter = require('../routes/index');
let serviceRouter = require('../routes/service');

let DB = require('./db');

// Connect to the database
mongoose.connect(DB.URI);

let mongoDB = mongoose.connection;

mongoDB.on('error', function() {
    console.log('Database connection error');
});

mongoDB.once('open', function() {
    console.log('Connected to MongoDB');
});

let app = express();

// Set up EJS
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Keep users logged in
app.set('trust proxy', 1);

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: 'auto'
    }
}));

// Set up Passport
app.use(passport.initialize());
app.use(passport.session());

require('./auth');

// Make the user available to the pages
app.use(function(req, res, next) {
    res.locals.user = req.user || null;
    next();
});

// Load CSS and Bootstrap
app.use(express.static(path.join(__dirname, '../public')));

app.use('/bootstrap', express.static(
    path.join(__dirname, '../node_modules/bootstrap')
));

// Website routes
app.use('/', indexRouter);
app.use('/services', serviceRouter);

// Handle missing pages
app.use(function(req, res, next) {
    next(createError(404));
});

// Error page
app.use(function(err, req, res, next) {
    console.error(err.name, err.message);

    res.status(err.status || 500);

    res.render('error', {
        title: 'Error',
        message: 'Something went wrong.'
    });
});

module.exports = app;