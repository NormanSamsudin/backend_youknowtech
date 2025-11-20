
require('dotenv').config();
const express = require("express");
const authRouter = require("./modules/auth/auth.routes");
const projectRouter = require("./modules/project/project.routes");
const songRouter = require("./modules/song/song.routes");
const attendanceRouter = require("./modules/attendance/attendance.routes");
const app = express();
const cors = require("cors");

const corsOptions = {
  origin: "*",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  preflightContinue: false,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "10kb" }));
app.use("/public", express.static("public"));

const setupSwagger = require('./utils/swagger');
setupSwagger(app);

// Register routes
app.use(authRouter);

app.use(projectRouter);
app.use(attendanceRouter);
app.use(songRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
  console.log(`Server is running on port ${PORT}`);
});
