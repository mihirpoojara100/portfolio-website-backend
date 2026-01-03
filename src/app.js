const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const router = require("./routes");

const createApp = () => {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Routes
  app.use("/api", router);

  // Error handling
  app.use(errorHandler);

  return app;
};

module.exports = createApp;
