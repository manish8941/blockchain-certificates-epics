let mongoose = require('mongoose');
const logger = require('../services/logger');

// DEMO MODE: MongoDB disabled
// const config = require('../loaders/config');

// mongoose.Promise = global.Promise;
// mongoose.connect(config.mongodbURI, {
//     useNewUrlParser: true,
//     useCreateIndex: true,
//     useUnifiedTopology: true,
//     autoIndex: false
// }).then(() => logger.info("You are connected to the database"))
//     .catch((err) => {
//         logger.error(err)
//     });

logger.info("MongoDB connection skipped (DEMO MODE)");

module.exports = mongoose;
