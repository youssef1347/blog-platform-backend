const express = require("express");
const dotenv = require("dotenv");
const { connectDatabase } = require("./utils/db");
dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`app is runinng on port ${PORT}`);
});

connectDatabase();