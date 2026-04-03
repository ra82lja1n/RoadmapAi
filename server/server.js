const express = require("express");
// const cors = require("cors");
const { config } = require("dotenv");

config();

const userRouter = require("./routes/userRouter");

const app = express();

// app.use(cors());
app.use(express.json());

app.use("/api", userRouter);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});