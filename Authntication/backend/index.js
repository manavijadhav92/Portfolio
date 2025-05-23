const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const port = process.env.PORT;
const mongoURI = process.env.mongoURI;
const auth = require("./auth");
const userRoutes = require("./userRoutes");
const cors = require("cors");
 
const app = express();
 
app.use(cors());
app.use(express.json());
app.use("/user", userRoutes);
 
mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () =>
      console.log(`Server is running on http://localhost:${port}`)
    );
  })
  .catch(() => {
    console.log("Error in connecting to mongo db");
  });

  app.get("/", auth, (req, res) => {
  res.send("Hello ");
});