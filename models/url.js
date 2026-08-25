const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        required: true,
        unique: true,
    },
    redirectURL: {
        type: String,
        required: true,
    },
    // an array of objects to store the visit history
    visitHistory: [ { timestamp: { type: Number }}],
},
{ timestamps: true}
);

const URL = mongoose.model("url", urlSchema);

module.exports = URL;