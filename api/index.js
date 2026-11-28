const { handleApi, initializeStorage, loadSessions } = require("../server");

let initialized;

module.exports = async function routineApi(req, res) {
  if (!initialized) {
    initialized = (async () => {
      await initializeStorage();
      await loadSessions();
    })();
  }
  await initialized;
  const url = new URL(req.url, `https://${req.headers.host || "routine.local"}`);
  await handleApi(req, res, url);
};
