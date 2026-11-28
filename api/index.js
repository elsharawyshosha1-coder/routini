const { handleApi, initializeStorage } = require("../server");

let initialized;

module.exports = async function routineApi(req, res) {
  if (!initialized) initialized = initializeStorage();
  await initialized;
  const url = new URL(req.url, `https://${req.headers.host || "routine.local"}`);
  await handleApi(req, res, url);
};
