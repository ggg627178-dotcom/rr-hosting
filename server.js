const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "https://rr-hosting.vercel.app"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("RR HOSTING BACKEND ONLINE!");
});

app.get("/status", (req, res) => {
  res.json({
    name: "RR HOSTING",
    status: "online"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("RR HOSTING running on port " + PORT);
});
