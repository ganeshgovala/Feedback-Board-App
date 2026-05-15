const express = require("express");
const cors = require("cors");
const routes = require("./routes/routes");
const feedbackRoutes = require("./routes/feedbackRoutes")
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/", routes);

app.use("/api/feedback", feedbackRoutes);
app.use("/auth", authRoutes);

app.listen(PORT, () => {
    console.log(`Server running at Port ${PORT}`);
})