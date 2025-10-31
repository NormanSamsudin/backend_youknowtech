
require('dotenv').config();
const express = require("express");
const authRouter = require("./modules/auth/auth.routes");
const app = express();

app.use(express.json({ limit: "10kb" }));
app.use("/public", express.static("public"));

const setupSwagger = require('./utils/swagger');
setupSwagger(app);

// Register routes
app.use(authRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
  console.log(`Server is running on port ${PORT}`);
});
