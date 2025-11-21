
require('dotenv').config();
require('reflect-metadata');
const express = require("express");
const AppDataSource = require("./config/typeorm");
const authRouter = require("./modules/auth/auth.routes");
const projectRouter = require("./modules/project/project.routes");
const songRouter = require("./modules/song/song.routes");
const attendanceRouter = require("./modules/attendance/attendance.routes");

const authRouterV2 = require("./modules/auth/v2/auth.routes");
const projectRouterV2 = require("./modules/project/v2/project.routes");
const songRouterV2 = require("./modules/song/v2/song.routes");
const attendanceRouterV2 = require("./modules/attendance/v2/attendance.routes");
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

app.use(authRouterV2);
app.use(projectRouterV2);
app.use(attendanceRouterV2);
app.use(songRouterV2);

const globalErrorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/AppError');

app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
    app.listen(PORT, function () {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });
