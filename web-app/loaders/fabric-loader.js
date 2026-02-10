if (process.env.ENABLE_FABRIC === "true") {
  let enrollment = require("../services/fabric/enrollment");
  enrollment.enrollAdmin();
}
