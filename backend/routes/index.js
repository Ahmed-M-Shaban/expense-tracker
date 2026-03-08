const serverLandingPage = require("./root");
const authRoute = require("./auth");
const incomeRoute = require("./income");
const expenseRoute = require("./expense");
const dashboardRoute = require("./dashboard");

const mountRoutes = (app) => {
  app.use("/", serverLandingPage);

  app.use("/api/v1/auth", authRoute);
  app.use("/api/v1/income", incomeRoute);
  app.use("/api/v1/expense", expenseRoute);
  app.use("/api/v1/dashboard", dashboardRoute);
};

module.exports = mountRoutes;
