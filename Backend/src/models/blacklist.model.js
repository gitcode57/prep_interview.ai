const mongoose = require('mongoose');

const blacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, 'Token is required']
    },
    timestamp: {
        type: Date,
        default: Date.now,
       
    }

})

const Blacklist = mongoose.model('Blacklist', blacklistSchema);
module.exports = Blacklist