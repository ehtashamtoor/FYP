const express = require("express");
const dotenv = require("dotenv");
const wordCounter = require("./routers/4WordCountRoute");
const rewrite = require("./routers/2rewriteRoute");
const Md5Gen = require("./routers/7Md5Gen");
const EngtoEng = require("./routers/11EngtoEngRoute");
const smallText = require("./routers/15SmallTextRoute");
const reverseText = require("./routers/17ReverseTextRoute");
const SpellChecker = require("./routers/5SpellCheckRoute");
const TxtToSpeech = require("./routers/13TextToSpeech");

// const connectDB = require('./config/db')

const app = express();
dotenv.config();
let cors = require("cors");
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

// ///////////////////////  connect Database
// connectDB();

app.get("/", (req, res) => {
  res.send("<h3>Server at Home</h3>");
  console.log("Server at Home");
});

app.use("/wordcounter", wordCounter);
app.use("/rewrite", rewrite);
app.use("/md5", Md5Gen);
app.use("/text-to-speech", TxtToSpeech);

app.use("/engtoeng", EngtoEng);
app.use("/smallText", smallText);
app.use("/reverseText", reverseText);
app.use("/spellChecker", SpellChecker);

const port = process.env.PORT || 5000;

// Vercel imports the exported app; listen only when run directly (local dev).
if (require.main === module) {
  app.listen(port, () => {
    console.log(`server running on port ${port}`);
  });
}

module.exports = app;
