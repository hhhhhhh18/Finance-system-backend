const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const recordRoutes = require("./routes/recordRoutes");

app.use("/api/records", recordRoutes);
app.use("/api/test", testRoutes);
app.use("/api/auth", authRoutes);
app.use(cors());


app.get("/", (req, res) => {
  res.send("Finance Backend Running...");
});

module.exports = app;