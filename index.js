const express = require('express');
const { connectToMongoDB} = require("./connect")
const urlRoute = require('./routes/url');
const URL = require('./models/url');
require("dotenv").config();
// creating app
const app = express();
// port 
const PORT = process.env.PORT || 8001;

connectToMongoDB(process.env.MONGODB_URI).then(() => console.log("MongoDB connected"))

app.use(express.json());
app.use("/url", urlRoute);

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    }, {$push: {
        visitHistory: {
          timestamp: Date.now(),
        },
    },
    });
    res.redirect(entry.redirectURL)
})

// listening - running server
app.listen(PORT, () => console.log(`Server started at PORT ${PORT}`));
