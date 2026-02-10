const expressSession = require('express-session');

// DEMO MODE: MongoDB session store disabled
// const connectMongo = require('connect-mongo');
// const config = require("./config");
// const mongoose = require("../database/mongoose");

let expessSessionConfig = {
    name: 'session_id',
    secret: "demo-secret-key", // ✅ REQUIRED
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 86400000
    }
    // store: Mongo store disabled in demo mode
};

let sessionMiddleware = expressSession(expessSessionConfig);

module.exports = sessionMiddleware;
