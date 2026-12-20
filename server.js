const express = require("express");
const app = express();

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
  console.log(`RR HOSTING running on port ${PORT}`);
});
